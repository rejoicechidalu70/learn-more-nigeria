DROP POLICY IF EXISTS "notes read" ON storage.objects;
CREATE POLICY "notes read"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'notes'
  AND (
    (storage.foldername(name))[1] = (select auth.uid())::text
    OR EXISTS (
      SELECT 1
      FROM public.notes AS note
      WHERE note.file_path = storage.objects.name
        AND (
          note.status = 'approved'
          OR note.uploader_id = (select auth.uid())
          OR (select public.has_role((select auth.uid()), 'admin'::public.app_role))
        )
    )
  )
);