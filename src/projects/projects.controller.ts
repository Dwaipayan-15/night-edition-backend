import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { JwtAuthGuard } from '../auth/jwt.guard';

@Controller('projects')
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createProject(@Body() body, @Request() req) {
    const projectData = {
      ...body,
      creatorId: req.user.userId,
    };

    return this.projectsService.create(projectData);
  }

  @Get()
  async getAllProjects() {
    return this.projectsService.findAll();
  }
}