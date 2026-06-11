import { Body, Controller, Get, Post, Redirect, Render, Param, HttpCode } from "@nestjs/common";
import { TurmaService } from "./turma.service";

@Controller('turmas')
export class TurmaController {

    constructor(private turmaService: TurmaService) {}

    @Get()
    @Render('turma/inicial')
    async inicial(): Promise<object> {
        const turmas = await this.turmaService.findAll();

        return {
            titulo: 'Consulta de Turmas',
            turmas
        }
    }
}
