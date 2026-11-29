-- Ensure the Vidwan registration batch belongs to Dr Prem Shankar Pandey.
-- Existing enrollments retain their batch ID if the batch already exists.
DO $$
DECLARE
  v_faculty_id uuid;
  v_course_id bigint;
  v_batch_id bigint;
  v_count integer;
BEGIN
  LOCK TABLE public.courses, public.batches IN SHARE ROW EXCLUSIVE MODE;

  SELECT count(*) INTO v_count
  FROM public.profiles
  WHERE role = 'faculty'
    AND regexp_replace(lower(full_name), '[^a-z0-9]+', '', 'g') = 'drpremshankarpandey';
  IF v_count <> 1 THEN
    RAISE EXCEPTION 'Expected exactly one faculty profile for Dr Prem Shankar Pandey; found %.', v_count;
  END IF;
  SELECT user_id INTO v_faculty_id
  FROM public.profiles
  WHERE role = 'faculty'
    AND regexp_replace(lower(full_name), '[^a-z0-9]+', '', 'g') = 'drpremshankarpandey';

  SELECT count(*) INTO v_count
  FROM public.courses
  WHERE regexp_replace(lower(title), '[^a-z0-9]+', '', 'g') = 'vidwanbatch';
  IF v_count > 1 THEN
    RAISE EXCEPTION 'Multiple Vidwan Batch courses found. Resolve duplicate courses before retrying.';
  END IF;
  SELECT id INTO v_course_id
  FROM public.courses
  WHERE regexp_replace(lower(title), '[^a-z0-9]+', '', 'g') = 'vidwanbatch';

  IF v_course_id IS NULL THEN
    IF EXISTS (
      SELECT 1 FROM public.courses
      WHERE lower(code) = 'vidwan-batch'
    ) THEN
      RAISE EXCEPTION 'Course code VIDWAN-BATCH is already used by a different course. No changes made.';
    END IF;
    INSERT INTO public.courses (code, title, is_active)
    VALUES ('VIDWAN-BATCH', 'Vidwan Batch', true)
    RETURNING id INTO v_course_id;
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.courses
    WHERE id = v_course_id AND NOT is_active
  ) THEN
    RAISE EXCEPTION 'Existing Vidwan Batch course is inactive. Review it before retrying.';
  END IF;

  SELECT count(*) INTO v_count
  FROM public.batches
  WHERE regexp_replace(lower(trim(batch_name)), '[^a-z0-9]+', '', 'g') = 'coursesvidwan';
  IF v_count > 1 THEN
    RAISE EXCEPTION 'Multiple courses-vidwan batches found. Resolve duplicate batches before retrying.';
  END IF;

  IF v_count = 1 THEN
    SELECT id INTO v_batch_id
    FROM public.batches
    WHERE regexp_replace(lower(trim(batch_name)), '[^a-z0-9]+', '', 'g') = 'coursesvidwan'
      AND course_id = v_course_id;
    IF v_batch_id IS NULL THEN
      RAISE EXCEPTION 'Existing courses-vidwan batch belongs to a different course. No changes made.';
    END IF;
    UPDATE public.batches
    SET batch_name = 'courses-vidwan',
        faculty_user_id = v_faculty_id
    WHERE id = v_batch_id;
  ELSE
    INSERT INTO public.batches (course_id, batch_name, faculty_user_id, start_date)
    VALUES (v_course_id, 'courses-vidwan', v_faculty_id, current_date)
    RETURNING id INTO v_batch_id;
  END IF;

  RAISE NOTICE 'Vidwan course %, batch % (courses-vidwan), is assigned to Dr Prem Shankar Pandey.', v_course_id, v_batch_id;
END;
$$;
