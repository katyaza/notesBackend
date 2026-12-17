import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { UpdateNoteDto } from './dto/update-note.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) {}

  async update(userId: string, noteId: string, data: UpdateNoteDto) {
    if (data.title === undefined && data.content === undefined) {
      throw new BadRequestException('No fields to update');
    }

    try {
      return await this.prisma.note.update({
        where: {
          id: noteId,
          userId,
        },
        data,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Note not found');
      }

      throw error;
    }
  }
}