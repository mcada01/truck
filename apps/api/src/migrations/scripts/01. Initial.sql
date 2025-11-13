-- =================================================================================
-- Author:		<Melissa Cadavid>
-- Create date: <20250209>
-- Description:	<script to insert role, permissions and user>
-- =================================================================================
DO $$ 

BEGIN --Role super admin
IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_role"
    WHERE
        "name" = 'Super Admin'
) THEN BEGIN
INSERT INTO
    public."tbl_role"(name, description)
VALUES
    (
        'Super Admin',
        'Administra las cuentas y maestros'
    );

END;

END IF;

BEGIN --Role admin parking
IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_role"
    WHERE
        "name" = 'Admin parking'
) THEN BEGIN
INSERT INTO
    public."tbl_role"(name, description)
VALUES
    (
        'Admin parking',
        'Administra los parqueaderos'
    );

END;

END IF;

BEGIN --Role driver
IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_role"
    WHERE
        "name" = 'Driver'
) THEN BEGIN
INSERT INTO
    public."tbl_role"(name, description)
VALUES
    (
        'Driver',
        'Administra los conductores'
    );

END;

END IF;

--Permissions
IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Crear roles'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Crear roles',
        'Permiso para crear un rol',
        'create-role'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Leer roles'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Leer roles',
        'Permiso para leer un rol',
        'read-role'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Actualizar roles'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Actualizar roles',
        'Permiso para actualizar un rol',
        'update-role'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Eliminar roles'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Eliminar roles',
        'Permiso para eliminar un rol',
        'delete-role'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Crear usuarios'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Crear usuarios',
        'Permiso para crear un usuario',
        'create-user'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Leer usuarios'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Leer usuarios',
        'Permiso para leer un usuario',
        'read-user'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Actualizar usuarios'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Actualizar usuarios',
        'Permiso para actualizar un usuario',
        'update-user'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Eliminar usuarios'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Eliminar usuarios',
        'Permiso para eliminar un usuario',
        'delete-user'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Crear permisos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Crear permisos',
        'Permiso para crear un permiso',
        'create-permission'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Leer permisos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Leer permisos',
        'Permiso para leer un permiso',
        'read-permission'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Actualizar permisos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Actualizar permisos',
        'Permiso para actualizar un permiso',
        'update-permission'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Eliminar permisos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Eliminar permisos',
        'Permiso para eliminar un permiso',
        'delete-permission'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Crear comodidades'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Crear comodidades',
        'Permiso para crear una comodidad',
        'create-amenity'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Leer comodidades'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Leer comodidades',
        'Permiso para leer una comodidad',
        'read-amenity'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Actualizar comodidades'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Actualizar comodidades',
        'Permiso para actualizar una comodidad',
        'update-amenity'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Eliminar comodidades'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Eliminar comodidades',
        'Permiso para eliminar una comodidad',
        'delete-amenity'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Crear parqueaderos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Crear parqueaderos',
        'Permiso para crear un parqueadero',
        'create-parking'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Leer parqueaderos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Leer parqueaderos',
        'Permiso para leer un parqueadero',
        'read-parking'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Actualizar parqueaderos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Actualizar parqueaderos',
        'Permiso para actualizar un parqueadero',
        'update-parking'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Eliminar parqueaderos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Eliminar parqueaderos',
        'Permiso para eliminar un parqueadero',
        'delete-parking'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Crear documentos legales'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Crear documentos legales',
        'Permiso para crear un documento legal',
        'create-legalDocument'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Leer documentos legales'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Leer documentos legales',
        'Permiso para leer un documento legal',
        'read-legalDocument'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Actualizar documentos legales'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Actualizar documentos legales',
        'Permiso para actualizar un documento legal',
        'update-legalDocument'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Eliminar documentos legales'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Eliminar documentos legales',
        'Permiso para eliminar un documento legal',
        'delete-legalDocument'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Crear vehiculos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Crear vehiculos',
        'Permiso para crear un vehiculo',
        'create-vehicle'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Leer vehiculos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Leer vehiculos',
        'Permiso para leer un vehiculo',
        'read-vehicle'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Actualizar vehiculos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Actualizar vehiculos',
        'Permiso para actualizar un vehiculo',
        'update-vehicle'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Eliminar vehiculos'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Eliminar vehiculos',
        'Permiso para eliminar un vehiculo,
        'delete-vehicle'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Crear reservas'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Crear reservas',
        'Permiso para crear una reserva',
        'create-booking'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Leer reservas'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Leer reservas',
        'Permiso para leer una reserva',
        'read-booking'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Actualizar reservas'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Actualizar reservas',
        'Permiso para actualizar una reserva',
        'update-booking'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Crear puntuaciones'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Crear puntuaciones',
        'Permiso para crear una puntuación',
        'create-rating'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Leer puntuaciones'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Leer puntuaciones',
        'Permiso para leer una puntuación',
        'read-rating'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Actualizar puntuaciones'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Actualizar puntuaciones',
        'Permiso para actualizar una puntuación',
        'update-rating'
    );

END;

END IF;

---Permissions to menu
IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Ver dashboard'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Ver dashboard',
        'Permiso para ver el dashboard',
        'see-dashboard'
    );

END;

END IF;

IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permission"
    WHERE
        "name" = 'Ver menu'
) THEN BEGIN
INSERT INTO
    public."tbl_permission"(name, description, key)
VALUES
    (
        'Ver menu',
        'Permiso para ver el menu',
        'see-menu'
    );

END;

END IF;

--Permissions role Super Admin
IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permissionRole"
) THEN BEGIN
INSERT INTO
    public."tbl_permissionRole"("idPermission", "idRole")
SELECT
    P."idPermission",
    (
        SELECT
            "idRole"
        FROM
            public."tbl_role"
        WHERE
            "name" = 'Super Admin'
    )
FROM
    public."tbl_permission" P
    LEFT OUTER JOIN public."tbl_permissionRole" PR ON P."idPermission" = PR."idPermission"
WHERE
    PR."idPermissionRole" IS NULL;

END;

END IF;

--Permissions role Driver
IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permissionRole"
    WHERE
        "idRole" = (
                           SELECT
                               "idRole"
                           FROM
                               public."tbl_role"
                           WHERE
                               "name" = 'Driver'
                       )

) THEN BEGIN
INSERT INTO
    public."tbl_permissionRole"("idPermission", "idRole")
SELECT
    P."idPermission",
    (
        SELECT
            "idRole"
        FROM
            public."tbl_role"
        WHERE
            "name" = 'Driver'
    )
FROM
    public."tbl_permission" P
    LEFT OUTER JOIN public."tbl_permissionRole" PR ON P."idPermission" = PR."idPermission"
WHERE
    PR."idPermissionRole" IS null and P.key in (
   'create-user', 'read-user', 'update-user',
   'create-legalDocument', 'read-legalDocument', 'update-legalDocument', 'delete-legalDocument',
   'create-vehicle', 'read-vehicle', 'update-vehicle', 'delete-vehicle',
   'create-booking', 'read-booking', 'update-booking',
   'create-rating', 'see-dashboard', 'see-menu');

END;

END IF;

--Permissions role Admin Parking
IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_permissionRole"
    WHERE
        "idRole" = (
                           SELECT
                               "idRole"
                           FROM
                               public."tbl_role"
                           WHERE
                               "name" = 'Admin parking'
                       )

) THEN BEGIN
INSERT INTO
    public."tbl_permissionRole"("idPermission", "idRole")
SELECT
    P."idPermission",
    (
        SELECT
            "idRole"
        FROM
            public."tbl_role"
        WHERE
            "name" = 'Admin parking'
    )
FROM
    public."tbl_permission" P
    LEFT OUTER JOIN public."tbl_permissionRole" PR ON P."idPermission" = PR."idPermission"
WHERE
    PR."idPermissionRole" IS null and P.key in (
    'create-user', 'read-user', 'update-user',
    'create-amenity', 'read-amenity', 'update-amenity',
    'delete-amenity', 'create-parking', 'read-parking', 'update-parking',
    'delete-parking', 'create-rating', 'see-dashboard', 'see-menu');

END;

END IF;

--User super admin
IF NOT EXISTS (
    SELECT
        *
    FROM
        public."tbl_user"
) THEN BEGIN
INSERT INTO
    public."tbl_user"(
        first_name, last_name, phone_number, email_address, age, purchase_parking_pass, gender, "password", username, birthdate, "createdAt", "updatedAt", "deletedAt", "idRole"
    )
VALUES
    (
        'Super',
        'Admin',
        2565656,
        'superadmin@gmail.com',
        41,
        null,
        'F',
        '$2y$10$5lY/1pBKN69oKNMXczFUquFjEhSHE3IPiXjKV5B.dnQZNXBoXld3O',
        'superadmin',
        '1990-01-01',
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP,
        null,
        1
    );

END;

END IF;

END IF;

END $$;
