import { Folder, FolderCheck, Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { type ChangeEvent, type FormEvent, useState } from 'react';
import {
  createProject,
  deleteProject,
  updateProject,
  uploadImageFile,
} from '../../lib/api';
import type { PortfolioContent, Project } from '../../types/portfolio';

interface ProjectsManagerProps {
  projects: Project[];
  onUpdated: (content: PortfolioContent) => void;
}

export function ProjectsManager({ projects, onUpdated }: ProjectsManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techTagsInput, setTechTagsInput] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [showInFolder, setShowInFolder] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setTechTagsInput('');
    setImageUrl('');
    setLiveUrl('');
    setGithubUrl('');
    setShowInFolder(false);
  }

  function startEdit(project: Project) {
    setEditingId(project.id);
    setTitle(project.title);
    setDescription(project.description);
    setTechTagsInput(project.techTags.join(', '));
    setImageUrl(project.imageUrl);
    setLiveUrl(project.liveUrl);
    setGithubUrl(project.githubUrl);
    setShowInFolder(Boolean(project.showInFolder));
    setStatus(null);
  }

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus(null);
    setUploading(true);
    try {
      const uploaded = await uploadImageFile(file, 'projects');
      setImageUrl(uploaded.url);
      setStatus({ type: 'success', text: 'Screenshot uploaded.' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Screenshot upload failed.',
      });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus(null);

    if (!title.trim() || !description.trim()) {
      setStatus({ type: 'error', text: 'Project title and description are required.' });
      return;
    }

    const payload = {
      title: title.trim(),
      description: description.trim(),
      techTags: techTagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      imageUrl: imageUrl.trim(),
      liveUrl: liveUrl.trim(),
      githubUrl: githubUrl.trim(),
      showInFolder,
    };

    setSaving(true);
    try {
      if (editingId) {
        const updated = await updateProject(editingId, payload);
        onUpdated(updated);
        setStatus({ type: 'success', text: 'Project updated.' });
      } else {
        const { content } = await createProject(payload);
        onUpdated(content);
        setStatus({ type: 'success', text: 'Project added.' });
      }
      resetForm();
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save project.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleFolder(project: Project) {
    setStatus(null);
    setTogglingId(project.id);
    try {
      const nextValue = !project.showInFolder;
      const updated = await updateProject(project.id, {
        title: project.title,
        description: project.description,
        techTags: project.techTags,
        imageUrl: project.imageUrl,
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl,
        showInFolder: nextValue,
      });
      onUpdated(updated);
      setStatus({
        type: 'success',
        text: nextValue
          ? `${project.title} pinned to Projects folder.`
          : `${project.title} removed from Projects folder.`,
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update folder visibility.',
      });
    } finally {
      setTogglingId(null);
    }
  }

  async function handleDelete(project: Project) {
    setStatus(null);
    try {
      const updated = await deleteProject(project.id);
      onUpdated(updated);
      if (editingId === project.id) resetForm();
      setStatus({ type: 'success', text: `Deleted ${project.title}.` });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete project.',
      });
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-bold text-sage-900">Projects</h2>
        <p className="mt-1 text-sm text-sage-600">
          Add projects with screenshots, tech tags, live demos, and GitHub links.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border-2 border-sage-100 bg-sage-50/70 p-5"
        noValidate
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-sage-800">
            {editingId ? 'Edit Project' : 'New Project'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-sage-600 hover:text-sage-900"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Cancel edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="project-title" className="block text-sm font-medium text-sage-700">
              Project Title
            </label>
            <input
              id="project-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Student Portal"
              required
              className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="project-tags" className="block text-sm font-medium text-sage-700">
              Tech Tags (comma-separated)
            </label>
            <input
              id="project-tags"
              type="text"
              value={techTagsInput}
              onChange={(e) => setTechTagsInput(e.target.value)}
              placeholder="Next.js, Laravel, MySQL"
              className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="project-description" className="block text-sm font-medium text-sage-700">
            Description
          </label>
          <textarea
            id="project-description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what the project does and what you built."
            required
            className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="project-live" className="block text-sm font-medium text-sage-700">
              Live URL (optional)
            </label>
            <input
              id="project-live"
              type="url"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://example.vercel.app"
              className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="project-github" className="block text-sm font-medium text-sage-700">
              GitHub URL (optional)
            </label>
            <input
              id="project-github"
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username/repo"
              className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-white px-3.5 py-2.5 text-sm text-sage-900 focus:border-sage-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border-2 border-sage-200 bg-white px-4 py-2 text-sm font-medium text-sage-700 hover:bg-sage-100">
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{uploading ? 'Uploading...' : 'Upload Screenshot'}</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleImageUpload}
              disabled={uploading}
              className="sr-only"
            />
          </label>

          {imageUrl && (
            <div className="flex items-center gap-3">
              <img
                src={imageUrl}
                alt="Project preview"
                referrerPolicy="no-referrer"
                className="h-12 w-20 rounded-md border border-sage-200 object-cover"
              />
              <button
                type="button"
                onClick={() => setImageUrl('')}
                className="cursor-pointer text-xs font-medium text-sage-600 hover:text-red-600"
              >
                Remove image
              </button>
            </div>
          )}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-sage-700">
          <input
            type="checkbox"
            checked={showInFolder}
            onChange={(e) => setShowInFolder(e.target.checked)}
            className="h-4 w-4 rounded border-sage-200 text-sage-600 focus:ring-sage-400"
          />
          <span>Show in Projects folder preview (others viewable via the &ldquo;...&rdquo; button)</span>
        </label>

        {status && (
          <p
            role={status.type === 'error' ? 'alert' : 'status'}
            className={`rounded-lg px-3.5 py-2.5 text-sm ${
              status.type === 'error'
                ? 'border border-red-200 bg-red-50 text-red-700'
                : 'border border-sage-300 bg-sage-100 text-sage-800'
            }`}
          >
            {status.text}
          </p>
        )}

        <div>
          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sage-700 disabled:opacity-60"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {saving ? 'Saving...' : editingId ? 'Save Project' : 'Add Project'}
          </button>
        </div>
      </form>

      {projects.length === 0 ? (
        <p className="rounded-2xl border-2 border-sage-100 bg-white px-6 py-8 text-center text-sm text-sage-500">
          No projects published yet. The public Portfolio section will display &ldquo;No projects published yet&rdquo;.
        </p>
      ) : (
        <ul className="divide-y divide-sage-100 rounded-2xl border-2 border-sage-100 bg-white">
          {projects.map((project) => (
            <li
              key={project.id}
              className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-center gap-4">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="h-14 w-22 shrink-0 rounded-xl border-2 border-sage-200 object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-22 shrink-0 items-center justify-center rounded-xl border-2 border-sage-200 bg-sage-100 text-xs text-sage-400">
                    No image
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold text-sage-900">
                    {project.title}
                  </p>
                  {project.techTags.length > 0 && (
                    <p className="truncate text-xs text-sage-500">
                      {project.techTags.join(' · ')}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={togglingId === project.id}
                  onClick={() => handleToggleFolder(project)}
                  title={project.showInFolder ? 'Remove from folder preview' : 'Show in folder preview'}
                  className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border-2 border-sage-200 px-3 text-xs font-semibold transition-colors disabled:opacity-60 ${
                    project.showInFolder
                      ? 'border-sage-300 bg-sage-100 text-sage-700 hover:bg-sage-200'
                      : 'border-sage-200 bg-white text-sage-600 hover:bg-sage-100 hover:text-sage-900'
                  }`}
                >
                  {project.showInFolder ? (
                    <FolderCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Folder className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{project.showInFolder ? 'In Folder' : 'Folder'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(project)}
                  aria-label={`Edit ${project.title}`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border-2 border-sage-200 text-sage-600 hover:bg-sage-100 hover:text-sage-900"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(project)}
                  aria-label={`Delete ${project.title}`}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border-2 border-sage-200 text-sage-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
