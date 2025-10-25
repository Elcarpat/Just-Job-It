import { Request, Response } from "express";
import { prisma } from "../config/db";

export async function createApply(req: Request, res: Response) {
  try {
    const { user_id, job_id } = req.body as { user_id: string; job_id: string };
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };

    if (!user_id || !job_id) {
      return res.status(400).json({ error: "besoin de user_id et job_id" });
    }

    if (!files || !files.cv || files.cv.length === 0) {
      return res.status(400).json({
        error: "CV file is required",
      });
    }

    const cvFile = files.cv[0];
    const coverLetterFile = files.cover_letter ? files.cover_letter[0] : null;

    const cvData = cvFile.buffer;
    const cvName = cvFile.originalname;
    const cvMimeType = cvFile.mimetype;
    const cvSize = cvFile.size;

    const coverLetterData = coverLetterFile ? coverLetterFile.buffer : null;
    const coverLetterName = coverLetterFile
      ? coverLetterFile.originalname
      : null;
    const coverLetterMimeType = coverLetterFile
      ? coverLetterFile.mimetype
      : null;
    const coverLetterSize = coverLetterFile ? coverLetterFile.size : null;

    const result = await prisma.applications.create({
      data: {
        user_id: parseInt(user_id),
        job_id: parseInt(job_id),
        cv_data: cvData,
        cv_name: cvName,
        cv_mime_type: cvMimeType,
        cv_size: cvSize,
        cover_letter_data: coverLetterData,
        cover_letter_name: coverLetterName,
        cover_letter_mime_type: coverLetterMimeType,
        cover_letter_size: coverLetterSize,
      },
    });

    return res.status(201).json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de Serveur" });
  }
}

export async function getUserApplications(req: Request, res: Response) {
  try {
    const { userid } = req.params;
    const user_id = Number(userid);

    if (!Number.isFinite(user_id)) {
      return res.status(400).json({ error: "user_id invalide" });
    }

    const apps = await prisma.applications.findMany({
      where: { user_id },
      include: {
        jobs: {
          select: {
            id: true,
            title: true,
            companies: { select: { id: true, name: true } },
          },
        },
      },
      orderBy: { created_at: "desc" },
    });

    const payload = apps.map((a) => ({
      id: a.id,
      job_id: a.job_id,
      status: a.status,
      cv_name: a.cv_name ?? null,
      cv_size: a.cv_size ?? null,
      cover_letter_name: a.cover_letter_name ?? null,
      cover_letter_size: a.cover_letter_size ?? null,
      created_at: a.created_at,
      jobTitle: a.jobs?.title ?? null,
      companyName: a.jobs?.companies?.name ?? null,
    }));

    return res.status(200).json(payload);
  } catch (error) {
    console.error("[getUserApplications] error:", error);
    return res.status(500).json({ error: "Erreur de Serveur" });
  }
}

export async function deleteApplications(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const applyId = parseInt(id);

    await prisma.applications.delete({
      where: { id: applyId },
    });

    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de Serveur" });
  }
}

export async function getApplicationCV(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const applyId = parseInt(id);

    const application = await prisma.applications.findUnique({
      where: { id: applyId },
      select: {
        cv_data: true,
        cv_mime_type: true,
        cv_name: true,
      },
    });

    res.setHeader("Content-Type", application?.cv_mime_type!);
    res.setHeader(
      "Content-Disposition",
      `attachement; filename="${application?.cv_name}"`
    );

    return res.send(application?.cv_data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de Serveur" });
  }
}

export async function getApplicationCoverLetter(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const applyId = parseInt(id);

    const application = await prisma.applications.findUnique({
      where: { id: applyId },
      select: {
        cover_letter_data: true,
        cover_letter_mime_type: true,
        cover_letter_name: true,
      },
    });

    res.setHeader("Content-Type", application?.cover_letter_mime_type!);
    res.setHeader(
      "Content-Disposition",
      `attachement; filename="${application?.cover_letter_name}"`
    );

    return res.send(application?.cover_letter_data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de Serveur" });
  }
}
