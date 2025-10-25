import { companies } from "@prisma/client";
import { prisma } from "../config/db"
import { Request, Response } from "express";


export async function listCompanies(req: Request, res: Response){
    try{
        const { name , location } = req.query as {name?: string; location?: string};

        let companies: companies[];

        const type = req.query.type as string | undefined;

        if ( name && location ){
            companies = await prisma.companies.findMany({
                where: {
                    name: {
                        contains: name,
                    },
                    headquarters: {
                        contains: location,
                    }
                },
                orderBy: { 
                    name: 'asc'
                }
            });
        }else if ( name && !location){
            companies = await prisma.companies.findMany({
                where: {
                    name: {
                        contains: name,
                    }
                },
                orderBy: { 
                    name: 'asc'
                }
            });
        }else if ( location && !name){
            companies = await prisma.companies.findMany({
                where: {
                    id: {
                        in: (await prisma.jobs.findMany({
                            where: {
                                location: {
                                    contains: location,
                                }
                            },
                            select: {
                                company_id: true
                            }
                        })).map(job => job.company_id)
                    }
                },
                orderBy: { 
                    name: 'asc'
                }
            });
        }else {
            companies = await prisma.companies.findMany({
                orderBy: { 
                    name: 'asc'
                }
            });
        }

        res.status(200).json( companies );
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erreur de serveur"})
    }
}

export async function getCompaniesById(req: Request, res: Response) {
    try{
        const { id } = req.params as { id: string };
        const companyId = parseInt(id);

        const company = await prisma.companies.findUnique({
            where: { id: companyId },
            include: { jobs: true},
        })

        res.status(200).json( company );
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erreur de serveur"})
    }
}

export async function deleteCompanies(req: Request, res: Response) {
    try{
        const { id } = req.params as { id: string };
        const companyId = parseInt(id);

        await prisma.companies.delete({
            where: { id: companyId }, 
        })
        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erreur de serveur"})
    }
}

export async function updateCompanies(req: Request, res: Response){
    try{
        const { id } = req.params as { id: string };
        const companyId = parseInt(id);
        const { name, website, description, headquarters} = req.body as {name?: string, 
            website?: string, 
            description?: string, 
            headquarters?: string,};

        await prisma.companies.update({
            where: { id: companyId },
            data: {
                name,
                website,
                description,
                headquarters
            }
        })
        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erreur de serveur"})
    }
}

export async function createCompanies(req: Request, res: Response){
    try{
        const { name, website, description, headquarters, profile_image} = req.body as {name: string, 
            website?: string, 
            description?: string, 
            headquarters?: string, 
            profile_image?: string};

        const company = await prisma.companies.create({
            data: {
                name,
                website,
                description,
                headquarters,
                profile_image
            }
        })

        res.status(201).json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erreur de serveur"})
    }
}