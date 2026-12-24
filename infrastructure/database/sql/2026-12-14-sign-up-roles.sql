-- GCODE_ROLES: the five sign-up roles (plus ADMIN).
-- Existing IDs keep their meaning, so every GCODE_USERS.ROLE_ID stays valid:
--   1 EXPERT       Domain experts: consultants, corporate professionals, experts, advisors & mentors, tech experts
--   2 FRESHER      Students / freshers
--   3 BUSINESS     Corporates, MSMEs, startups & entrepreneurs   (was STARTUP)
--   4 INSTITUTION  Universities, colleges, government bodies, incubation centres, NGOs
--   5 ADMIN        unchanged, not selectable at sign-up
--   6 INVESTOR     new: angel investors, investment firms
-- Safe to run more than once.

UPDATE gcode_roles SET role_name = 'BUSINESS' WHERE role_id = 3 AND role_name = 'STARTUP';

MERGE INTO gcode_roles r
USING (SELECT 6 AS role_id, 'INVESTOR' AS role_name FROM dual) s
ON (r.role_id = s.role_id)
WHEN NOT MATCHED THEN INSERT (role_id, role_name) VALUES (s.role_id, s.role_name);

COMMIT;

-- Check: expect 1 EXPERT, 2 FRESHER, 3 BUSINESS, 4 INSTITUTION, 5 ADMIN, 6 INVESTOR
SELECT role_id, role_name FROM gcode_roles ORDER BY role_id;
