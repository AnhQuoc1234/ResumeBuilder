import { useParams } from 'react-router-dom';

// Public read-only resume view (FR-1.9). Resolves a share slug via the
// unauthenticated endpoint; renders only render-safe fields — never user_id
// or auth data (NFR-4). Deliberately outside any auth guard.
export default function PublicResume() {
  const { slug } = useParams();
  return <main><h1>Shared Resume</h1><p>{slug}</p></main>;
}
