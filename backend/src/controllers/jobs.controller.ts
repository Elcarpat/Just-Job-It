import { Request, Response } from "express";
import { prisma } from "../config/db";
import { jobs } from "@prisma/client";

export async function getJobsById(req: Request, res: Response) {
    try{
        const { id } = req.params as {id: string};
        const jobId = parseInt(id);
        
        const job = await prisma.jobs.findUnique({
            where: { id: jobId },
        })

        res.status(200).json( job );
    } catch (error) {
        res.status(500).json({ error: "Erreur de serveur"});
    }
    
}

export async function createJob(req: Request, res: Response) {
    try {
        const { title, description, location, company_id } = req.body as {
            title: string;
            description: string;
            location: string;
            company_id: number;
        };

        if (!title || !description || !location || !company_id) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const newJob = await prisma.jobs.create({
            data: {
                title,
                description,
                location,
                company_id,
            },
        });

        res.status(201).json(newJob);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
}

export async function updateJobs(req: Request, res: Response){
    try{
        const { id } = req.params as { id: string };
        const jobId = parseInt(id);
        const { title, location, description,} = req.body as {title?: string, 
            description?: string, 
            location?: string,};

        await prisma.jobs.update({
            where: { id: jobId },
            data: {
                title,
                description,
                location,
            }
        })
        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erreur de serveur"})
    }
}

export async function deleteJob(req: Request, res: Response){
    try {
        const { id } = req.params as { id: string};
        const jobId = parseInt(id);
        
        await prisma.jobs.delete({
            where: {id: jobId},
        })
        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erreur de serveur"})
    }
}

export async function getAllJobs(req: Request, res: Response){
  try{
    let jobs:  jobs[];

    jobs = await prisma.jobs.findMany({});

    return res.status(200).json(jobs);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erreur de serveur"});
  }
}