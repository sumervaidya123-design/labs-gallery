import { ChangeEvent, FormEvent, useState } from 'react';
import {
  AlignLeft,
  Check,
  Cpu,
  Gamepad2,
  Globe,
  ImagePlus,
  Link2,
  Plus,
  Server,
  Shield,
  Sparkles,
  Type,
  X,
} from 'lucide-react';
import { Project, ProjectType } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface SubmitModalProps {
  open: boolean;
  onClose: () => void;
  onAddProject: (project: Project) => void;
}

const ACCEPTED_MEDIA =
  'image/gif,image/png,image/jpeg,image/webp,image/avif,image/svg+xml,video/mp4,video/webm';

const CATEGORY_ICONS: Array<{ value: ProjectType; icon: typeof Globe }> = [
  { value: 'web app', icon: Globe },
  { value: 'game engine', icon: Gamepad2 },
  { value: 'security', icon: Shield },
  { value: 'infra', icon: Server },
  { value: 'ai & ml', icon: Cpu },
  { value: 'interactive', icon: Sparkles },
];

export function SubmitModal({ open, onClose, onAddProject }: SubmitModalProps) {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [type, setType] = useState<ProjectType>('web app');
  const [mediaUrl, setMediaUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setMediaUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim().toLowerCase();
    const slug =
      cleanName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') ||
      `project-${Date.now()}`;

    const newProject: Project = {
      id: `${slug}-${Date.now()}`,
      slug,
      name: cleanName,
      tagline: summary.trim().toLowerCase(),
      description: summary.trim().toLowerCase(),
      type,
      stack: ['react', 'typescript'],
      status: 'active',
      year: new Date().getFullYear(),
      makers: ['core dev'],
      team: 'sdslabs iitr',
      featured: false,
      stars: 1,
      image: mediaUrl.trim(),
      liveUrl: url.trim(),
      repoUrl: url.trim(),
      accentNote: 'new',
    };

    onAddProject(newProject);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setUrl('');
      setSummary('');
      setMediaUrl('');
      onClose();
    }, 900);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel compact simple-upload-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="close"
        >
          <X size={15} />
        </button>

        <div className="modal-content" style={{ gap: 14 }}>
          <div className="upload-modal-head">
            <h2 className="modal-title" style={{ fontSize: 22 }}>
              new project<span className="geo-block" aria-hidden="true" />
            </h2>
            <img
              src="/sticker-upload.png"
              alt=""
              aria-hidden="true"
              className="sticker-upload-modal"
            />
          </div>

          {submitted ? (
            <div className="upload-done-state">
              <span className="upload-done-badge">
                <Check size={22} color="#fff" />
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="simple-upload-form">
              {/* Clickable Media Dropzone */}
              <label className="media-dropzone" title="upload gif, image, or video">
                {mediaUrl ? (
                  <ProjectMedia src={mediaUrl} alt="preview" lazy={false} />
                ) : (
                  <div className="media-dropzone-empty">
                    <ImagePlus size={24} strokeWidth={1.7} />
                    <span>gif · img · mp4</span>
                  </div>
                )}
                <input
                  type="file"
                  accept={ACCEPTED_MEDIA}
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
              </label>

              {/* Icon-Only Category Selector */}
              <div className="cat-icon-row" role="radiogroup" aria-label="category">
                {CATEGORY_ICONS.map(({ value, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    className={`cat-icon-btn ${type === value ? 'active' : ''}`}
                    onClick={() => setType(value)}
                    title={value}
                    aria-label={value}
                    aria-pressed={type === value}
                  >
                    <Icon size={16} strokeWidth={2} />
                  </button>
                ))}
              </div>

              {/* Icon-Prefixed Minimal Inputs */}
              <div className="icon-field">
                <Type size={15} className="icon-field-svg" />
                <input
                  className="icon-field-input"
                  placeholder="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="icon-field">
                <Link2 size={15} className="icon-field-svg" />
                <input
                  type="url"
                  className="icon-field-input"
                  placeholder="link"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                />
              </div>

              <div className="icon-field">
                <ImagePlus size={15} className="icon-field-svg" />
                <input
                  className="icon-field-input"
                  placeholder="media url (optional)"
                  value={mediaUrl.startsWith('data:') ? '' : mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                />
              </div>

              <div className="icon-field align-top">
                <AlignLeft size={15} className="icon-field-svg" />
                <textarea
                  className="icon-field-input"
                  rows={2}
                  placeholder="pitch"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  required
                />
              </div>

              <div className="modal-actions" style={{ justifyContent: 'flex-end', paddingTop: 2 }}>
                <button type="submit" className="btn-primary">
                  <Plus size={15} strokeWidth={2.5} />
                  <span>add</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
