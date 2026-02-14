-- ============================================
-- ADD COLLEGE OF COMPUTING STUDIES DEPARTMENTS
-- ============================================
-- Add the 3 courses for College of Computing Studies
-- ============================================

-- Insert College of Computing Studies courses
INSERT INTO departments (name, code, description, is_active) VALUES
('Bachelor of Science in Information Technology', 'BSIT', 'BSIT Program - College of Computing Studies', TRUE),
('Bachelor of Science in Computer Science', 'BSCS', 'BSCS Program - College of Computing Studies', TRUE),
('Associates in Computing Studies', 'ACT', 'ACT Program - College of Computing Studies', TRUE)
ON CONFLICT (code) DO UPDATE
SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  is_active = TRUE;

-- Verify departments were created
SELECT id, name, code, description, is_active
FROM departments
WHERE code IN ('BSIT', 'BSCS', 'ACT')
ORDER BY code;

