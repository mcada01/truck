import { ConfigService } from '@nestjs/config';
import { createConnection } from 'typeorm';
import { User } from 'src/domain/entities/user.entity';
import { ForgottenPassword } from 'src/domain/entities/forgottenpassword.entity';
import { RefreshToken } from 'src/domain/entities/refreshToken.entity';
import { Role } from 'src/domain/entities/role.entity';
import { Permission } from 'src/domain/entities/permission.entity';
import { PermissionRole } from 'src/domain/entities/permission_role.entity';
import { Session } from 'src/domain/entities/session.entity';
import { Amenity } from 'src/domain/entities/amenity.entity';
import { Parking } from 'src/domain/entities/parking.entity';
import { AmenityParking } from 'src/domain/entities/amenity_parking.entity';
import { LegalDocument } from 'src/domain/entities/legal_document.entity';
import { UserDocument } from 'src/domain/entities/user_document.entity';
import { Vehicle } from 'src/domain/entities/vehicle.entity';
import { Booking } from 'src/domain/entities/booking.entity';
import { Payment } from 'src/domain/entities/payment.entity';
import { Collection } from 'src/domain/entities/collection.entity';
import { Rating } from 'src/domain/entities/rating.entity';
import { ParkingImages } from 'src/domain/entities/parking_images.entity';

export const databaseProviders = [
  {
    provide: 'DATABASE_CONNECTION',
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      return await createConnection({
        type: 'postgres',
        host: configService.get<string>('database.host'),
        port: configService.get<number>('database.port'),
        username: configService.get<string>('database.username'),
        password: configService.get<string>('database.password'),
        database: configService.get<string>('database.database'),
        entities: [
          User,
          ForgottenPassword,
          RefreshToken,
          Role,
          Permission,
          PermissionRole,
          Session,
          Amenity,
          Parking,
          AmenityParking,
          LegalDocument,
          UserDocument,
          Vehicle,
          Booking,
          Payment,
          Collection,
          Rating,
          ParkingImages,
        ],
        synchronize: true,
        logging: false,
      });
    },
  },
];
