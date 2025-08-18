import {
    BaseEntity,
    Column,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from './user.entity';
import { LegalDocument } from './legal_document.entity';

@Entity({
name: 'tbl_userDocument',
})
export class UserDocument extends BaseEntity {
    @PrimaryGeneratedColumn()
    idUserDocument: number;

    @Column({ name: 'idUser' })
    idUser: number;

    @Column({ name: 'idLegalDocument' })
    idLegalDocument: number;

    @Column({ type: 'boolean', nullable: true, default: false })
    isApproved: boolean;

    @ManyToOne(() => User, (user) => user.usersDocuments)
    @JoinColumn({ name: 'idUser' })
    user: User;

    @ManyToOne(() => LegalDocument, (legalDocument) => legalDocument.usersDocuments)
    @JoinColumn({ name: 'idLegalDocument' })
    legalDocument: LegalDocument;
}
