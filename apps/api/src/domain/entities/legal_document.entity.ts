import { BaseEntity, Column, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn, ManyToMany, OneToMany } from 'typeorm';
import { UserDocument } from './user_document.entity';

@Entity({
name: 'tbl_legalDocument',
})
export class LegalDocument extends BaseEntity {
    @PrimaryGeneratedColumn()
    idLegalDocument: number;
    @Column({ type: 'varchar', nullable: false })
    name: string;
    @Column({ type: 'timestamptz', nullable: true, default: () => 'now()' })
    createdAt: Date;
    @UpdateDateColumn()
    updatedAt: Date;
    @DeleteDateColumn()
    deletedAt?: Date;

    @OneToMany(() => UserDocument, (userDocument) => userDocument.legalDocument)
    usersDocuments: UserDocument[];
}
