import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum ProjectStatus {
  OPEN = 'OPEN',
  IN_PRODUCTION = 'IN_PRODUCTION',
  COMPLETED = 'COMPLETED',
}

export enum ProjectCreatorRole {
  DIRECTOR = 'DIRECTOR',
  PRODUCER = 'PRODUCER',
}

@Entity()
export class Project {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  creatorId: string;

  @Column({
    type: 'enum',
    enum: ProjectCreatorRole,
  })
  createdByRole: ProjectCreatorRole;

  @Column()
  title: string;

  @Column()
  genre: string;

  @Column()
  description: string;

  @Column('text')
  rolesNeeded: string;

  @Column()
  budgetRange: string;

  @Column()
  timeline: string;

  @Column()
  location: string;

  @Column({ type: 'text', nullable: true })
  fullStory: string;

  @Column({ type: 'text', nullable: true })
  concept: string;

  @Column({ default: false })
  fundingRequired: boolean;

  @Column({
    type: 'enum',
    enum: ProjectStatus,
    default: ProjectStatus.OPEN,
  })
  status: ProjectStatus;

  @CreateDateColumn()
  createdAt: Date;
}