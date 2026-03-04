import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Application } from './application.entity';
import { ApplicationStatus } from './application.entity';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application)
    private applicationRepository: Repository<Application>,
  ) {}

  async apply(data: Partial<Application>) {
    const application = this.applicationRepository.create(data);
    return this.applicationRepository.save(application);
  }

  async findByProject(projectId: string) {
    return this.applicationRepository.find({ where: { projectId } });
  }
  async updateStatus(applicationId: string, status: ApplicationStatus) {
  const application = await this.applicationRepository.findOne({
    where: { id: applicationId },
  });

  if (!application) {
    throw new NotFoundException('Application not found');
  }

  application.status = status;

  return this.applicationRepository.save(application);
}
}
