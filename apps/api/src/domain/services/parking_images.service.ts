import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { Repository } from 'typeorm';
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
        const imgs = await ParkingImages.findByIds(imageIds);

        for (const img of imgs) {
          const fullPath = path.join(this.uploadPath, img.fileName);

          if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath); // 💥 Eliminar archivo físico
          }

          await img.remove(); // 💥 Eliminar registro en BD
        }

        return true;
    }

    private slug(text: string) {
        return text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    }
}
