export interface IFile {
  id: string;
  name: string;
  filename: string;
  public_path: string | null;
  mime_type: string;
  type: string;
  original_name: string | null;
  size: number | null;
  created_at: string;
}
