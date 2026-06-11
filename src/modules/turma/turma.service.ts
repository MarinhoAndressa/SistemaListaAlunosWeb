import { Injectable } from "@nestjs/common";
import { Turma } from "./turma.entity";

@Injectable()
export class TurmaService {     
    async findAll(): Promise<Turma[]> {
        return Turma.find();
    }
}