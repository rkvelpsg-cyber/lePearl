-- Reassign the existing combined PGT + TGT batch without changing its ID or name.
-- Existing student enrollments and academic content remain attached to the same batch.
DO $$
DECLARE
  v_faculty_id uuid;
  v_batch_id bigint;
  v_course_id bigint;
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
  FROM public.batches
  WHERE lower(trim(batch_name)) = 'pgt-tgt-sadhana-a';
  IF v_count <> 1 THEN
    RAISE EXCEPTION 'Expected exactly one PGT-TGT-Sadhana-A batch; found %.', v_count;
  END IF;

  SELECT id, course_id INTO v_batch_id, v_course_id
  FROM public.batches
  WHERE lower(trim(batch_name)) = 'pgt-tgt-sadhana-a';

  IF NOT EXISTS (
    SELECT 1
    FROM public.courses
    WHERE id = v_course_id
      AND regexp_replace(lower(title), '[^a-z0-9]+', '', 'g') LIKE 'pgt%tgt%'
  ) THEN
    RAISE EXCEPTION 'The PGT-TGT-Sadhana-A batch is not attached to a PGT + TGT course.';
  END IF;

  UPDATE public.batches
  SET faculty_user_id = v_faculty_id
  WHERE id = v_batch_id;

  RAISE NOTICE 'Combined PGT + TGT batch % is assigned to Dr Prem Shankar Pandey; the batch ID and name are unchanged.', v_batch_id;
END;
$$;
