import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository, In } from 'typeorm';
import { ParkingImages } from '../entities/parking_images.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ParkingImagesService extends CrudService<ParkingImages> {
    uploadPath = path.join(__dirname, '../../uploads/parkings');

    constructor(
        @InjectRepository(ParkingImages)
        private readonly repository: Repository<ParkingImages>,
    ) {
        super(repository);
    }

    async saveImages(idParking: number, nameParking: string, images: Express.Multer.File[]) {
        const existing = await ParkingImages.find({
          where: { idParking },
          order: { idParkingImages: 'ASC' }
        });

        let sequence = existing.length > 0 ? existing.length + 1 : 1;

        const savedFiles = [];

        for (const img of images) {
          const fileName = img.filename;

          const entity = ParkingImages.create({
            idParking,
            fileName
          });

          await entity.save();
          savedFiles.push(entity);

          sequence++;
        }

        return savedFiles;
    }

    async deleteImages(imageIds: number[]) {
        if (!Array.isArray(imageIds) || imageIds.length === 0) return;

        const imgs = await ParkingImages.find({
            where: { idParkingImages: In(imageIds) }
        });

        for (const img of imgs) {
            const fullPath = path.join(this.uploadPath, img.fileName);

            if (fs.existsSync(fullPath)) {
                fs.unlinkSync(fullPath);
            }

            await ParkingImages.delete(img.idParkingImages);
        }
    }

    private slug(text: string) {
        return text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    }
}
