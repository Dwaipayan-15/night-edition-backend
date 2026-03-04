import { Controller, Post, Body, UseGuards, Request, Get, Param, Patch } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { ApplicationStatus } from './application.entity';

@Controller('applications')
export class ApplicationsController {
  constructor(private applicationsService: ApplicationsService) {}

  @UseGuards(JwtAuthGuard)
  @Post(':projectId')
  async apply(
    @Param('projectId') projectId: string,
    @Body() body,
    @Request() req,
  ) {
    const data = {
      projectId,
      applicantId: req.user.userId,
      ...body,
    };

    return this.applicationsService.apply(data);
  }

  @UseGuards(JwtAuthGuard)
  @Get('project/:projectId')
  async getApplications(@Param('projectId') projectId: string) {
    return this.applicationsService.findByProject(projectId);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  updateStatus(
  @Param('id') id: string,
  @Body('status') status: ApplicationStatus,
  ) {
  return this.applicationsService.updateStatus(id, status);
  }
}