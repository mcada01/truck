-- =================================================================================
-- Author:		<Melissa Cadavid>
-- Create date: <20250915>
-- Description:	<script to insert amenities>
-- =================================================================================
DO $$

BEGIN
IF NOT EXISTS (SELECT * FROM public."tbl_amenity" WHERE "name" = 'WiFi') THEN
    BEGIN
        INSERT INTO public."tbl_amenity"(name, icon)
        VALUES ( 'WiFi', 'wifi' );

    END;
END IF;

IF NOT EXISTS (SELECT * FROM public."tbl_amenity" WHERE "name" = 'Baños') THEN
    BEGIN
        INSERT INTO public."tbl_amenity"(name, icon)
        VALUES ( 'Baños', 'restroom' );

    END;
END IF;

IF NOT EXISTS (SELECT * FROM public."tbl_amenity" WHERE "name" = 'Habitaciones') THEN
    BEGIN
        INSERT INTO public."tbl_amenity"(name, icon)
        VALUES ( 'Habitaciones', 'bed' );

    END;
END IF;

IF NOT EXISTS (SELECT * FROM public."tbl_amenity" WHERE "name" = 'Mascotas') THEN
    BEGIN
        INSERT INTO public."tbl_amenity"(name, icon)
        VALUES ( 'Mascotas', 'paw' );

    END;
END IF;

END $$;