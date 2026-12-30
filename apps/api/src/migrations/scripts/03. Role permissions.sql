-- =================================================================================
-- Description: default permissions for the "Driver" and "Admin parking" roles.
-- Run after 01.Initial_post.sql. Safe to run more than once.
-- =================================================================================
INSERT INTO public."tbl_permissionRole" ("idRole", "idPermission")
SELECT r."idRole", p."idPermission"
FROM (VALUES
    ('Driver', 'see-dashboard'),
    ('Driver', 'see-menu'),
    ('Driver', 'read-parking'),
    ('Driver', 'read-amenity'),
    ('Driver', 'create-booking'),
    ('Driver', 'read-booking'),
    ('Driver', 'update-booking'),
    ('Driver', 'create-vehicle'),
    ('Driver', 'read-vehicle'),
    ('Driver', 'update-vehicle'),
    ('Driver', 'create-rating'),
    ('Driver', 'read-rating'),
    ('Driver', 'update-rating'),
    ('Admin parking', 'see-dashboard'),
    ('Admin parking', 'see-menu'),
    ('Admin parking', 'create-parking'),
    ('Admin parking', 'read-parking'),
    ('Admin parking', 'update-parking'),
    ('Admin parking', 'read-amenity'),
    ('Admin parking', 'read-booking'),
    ('Admin parking', 'update-booking'),
    ('Admin parking', 'create-vehicle'),
    ('Admin parking', 'read-vehicle'),
    ('Admin parking', 'update-vehicle'),
    ('Admin parking', 'read-rating')
) AS d(role_name, permission_key)
JOIN public."tbl_role" r ON r."name" = d.role_name
JOIN public."tbl_permission" p ON p."key" = d.permission_key
WHERE NOT EXISTS (
    SELECT 1 FROM public."tbl_permissionRole" pr
    WHERE pr."idRole" = r."idRole" AND pr."idPermission" = p."idPermission"
);
