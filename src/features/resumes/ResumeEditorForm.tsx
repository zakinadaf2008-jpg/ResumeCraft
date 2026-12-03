import { Plus } from 'lucide-react';
import {
  useFieldArray,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from 'react-hook-form';
import { Button } from '../../components/Button';
import { FormField, inputClassName, textareaClassName } from '../../components/FormField';
import {
  createEmptyEducationEntry,
  createEmptyProjectEntry,
  type EditorFormValues,
} from './editorForm';
import { RepeatableEntryCard } from './RepeatableEntryCard';
import { SectionAccordion } from './SectionAccordion';

export type EditorSectionKey =
  | 'personalInfo'
  | 'summary'
  | 'education'
  | 'skills'
  | 'projects';

interface ResumeEditorFormProps {
  control: Control<EditorFormValues>;
  register: UseFormRegister<EditorFormValues>;
  errors: FieldErrors<EditorFormValues>;
  openSections: Record<EditorSectionKey, boolean>;
  onToggleSection: (section: EditorSectionKey) => void;
}

export function ResumeEditorForm({
  control,
  register,
  errors,
  openSections,
  onToggleSection,
}: ResumeEditorFormProps) {
  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: 'education',
  });

  const {
    fields: projectFields,
    append: appendProject,
    remove: removeProject,
  } = useFieldArray({
    control,
    name: 'projects',
  });

  return (
    <div className="space-y-4">
      <SectionAccordion
        title="Personal information"
        subtitle="Required for PDF export: full name and contact email"
        open={openSections.personalInfo}
        onToggle={() => onToggleSection('personalInfo')}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <FormField
              id="personal-full-name"
              label="Full name"
              required
              error={errors.personalInfo?.fullName?.message}
            >
              <input
                id="personal-full-name"
                type="text"
                autoComplete="name"
                placeholder="Maya Nair"
                aria-invalid={Boolean(errors.personalInfo?.fullName)}
                aria-describedby={
                  errors.personalInfo?.fullName ? 'personal-full-name-error' : undefined
                }
                className={inputClassName(Boolean(errors.personalInfo?.fullName))}
                {...register('personalInfo.fullName')}
              />
            </FormField>
          </div>

          <FormField
            id="personal-contact-email"
            label="Contact email"
            required
            error={errors.personalInfo?.contactEmail?.message}
          >
            <input
              id="personal-contact-email"
              type="email"
              autoComplete="email"
              placeholder="maya.nair.demo@example.edu"
              aria-invalid={Boolean(errors.personalInfo?.contactEmail)}
              aria-describedby={
                errors.personalInfo?.contactEmail ? 'personal-contact-email-error' : undefined
              }
              className={inputClassName(Boolean(errors.personalInfo?.contactEmail))}
              {...register('personalInfo.contactEmail')}
            />
          </FormField>

          <FormField
            id="personal-phone"
            label="Phone (optional)"
            error={errors.personalInfo?.phone?.message}
          >
            <input
              id="personal-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 (555) 014-8821"
              aria-invalid={Boolean(errors.personalInfo?.phone)}
              aria-describedby={errors.personalInfo?.phone ? 'personal-phone-error' : undefined}
              className={inputClassName(Boolean(errors.personalInfo?.phone))}
              {...register('personalInfo.phone')}
            />
          </FormField>

          <FormField
            id="personal-location"
            label="Location (optional)"
            error={errors.personalInfo?.location?.message}
          >
            <input
              id="personal-location"
              type="text"
              placeholder="Bengaluru, IN"
              aria-invalid={Boolean(errors.personalInfo?.location)}
              aria-describedby={
                errors.personalInfo?.location ? 'personal-location-error' : undefined
              }
              className={inputClassName(Boolean(errors.personalInfo?.location))}
              {...register('personalInfo.location')}
            />
          </FormField>

          <FormField
            id="personal-portfolio-url"
            label="Portfolio or LinkedIn URL (optional)"
            error={errors.personalInfo?.portfolioUrl?.message}
          >
            <input
              id="personal-portfolio-url"
              type="url"
              placeholder="https://github.com/maya-nair-demo"
              aria-invalid={Boolean(errors.personalInfo?.portfolioUrl)}
              aria-describedby={
                errors.personalInfo?.portfolioUrl ? 'personal-portfolio-url-error' : undefined
              }
              className={inputClassName(Boolean(errors.personalInfo?.portfolioUrl))}
              {...register('personalInfo.portfolioUrl')}
            />
          </FormField>
        </div>
      </SectionAccordion>

      <SectionAccordion
        title="Professional summary"
        subtitle="Optional short paragraph introducing your coursework and goals"
        open={openSections.summary}
        onToggle={() => onToggleSection('summary')}
      >
        <FormField
          id="professional-summary"
          label="Summary"
          helperText="Leave blank to omit this section from your preview and PDF."
          error={errors.summary?.message}
        >
          <textarea
            id="professional-summary"
            rows={4}
            placeholder="First-year Computer Science student focused on building accessible web interfaces..."
            aria-invalid={Boolean(errors.summary)}
            aria-describedby={
              errors.summary ? 'professional-summary-error' : 'professional-summary-helper'
            }
            className={textareaClassName(Boolean(errors.summary))}
            {...register('summary')}
          />
        </FormField>
      </SectionAccordion>

      <SectionAccordion
        title="Education"
        subtitle={
          educationFields.length === 1
            ? '1 entry'
            : `${educationFields.length} entries`
        }
        open={openSections.education}
        onToggle={() => onToggleSection('education')}
      >
        <div className="space-y-4">
          {educationFields.length === 0 ? (
            <p className="text-sm text-muted-ink">
              No education entries added yet. Blank sections are hidden in the preview.
            </p>
          ) : (
            <div className="space-y-3">
              {educationFields.map((field, index) => {
                const instId = `education-${index}-institution`;
                const degreeId = `education-${index}-degree`;
                const yearId = `education-${index}-year`;

                return (
                  <RepeatableEntryCard
                    key={field.id}
                    label="Education"
                    index={index}
                    onRemove={() => removeEducation(index)}
                  >
                    <FormField
                      id={instId}
                      label="Institution"
                      error={errors.education?.[index]?.institution?.message}
                    >
                      <input
                        id={instId}
                        type="text"
                        placeholder="National Institute of Engineering"
                        className={inputClassName(Boolean(errors.education?.[index]?.institution))}
                        {...register(`education.${index}.institution`)}
                      />
                    </FormField>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <FormField
                        id={degreeId}
                        label="Degree or course"
                        error={errors.education?.[index]?.degree?.message}
                      >
                        <input
                          id={degreeId}
                          type="text"
                          placeholder="B.Tech in Computer Science"
                          className={inputClassName(Boolean(errors.education?.[index]?.degree))}
                          {...register(`education.${index}.degree`)}
                        />
                      </FormField>

                      <FormField
                        id={yearId}
                        label="Graduation or expected year"
                        error={errors.education?.[index]?.graduationYear?.message}
                      >
                        <input
                          id={yearId}
                          type="text"
                          placeholder="Expected 2029"
                          className={inputClassName(
                            Boolean(errors.education?.[index]?.graduationYear),
                          )}
                          {...register(`education.${index}.graduationYear`)}
                        />
                      </FormField>
                    </div>
                  </RepeatableEntryCard>
                );
              })}
            </div>
          )}

          <Button
            variant="outline"
            onClick={() => appendEducation(createEmptyEducationEntry())}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add education</span>
          </Button>
        </div>
      </SectionAccordion>

      <SectionAccordion
        title="Skills"
        subtitle="Comma-separated technical and coursework skills"
        open={openSections.skills}
        onToggle={() => onToggleSection('skills')}
      >
        <FormField
          id="skills-input"
          label="Skills"
          helperText="Separate skills with commas (e.g. React, TypeScript, Tailwind CSS, SQL)."
          error={errors.skillsInput?.message}
        >
          <input
            id="skills-input"
            type="text"
            placeholder="React, TypeScript, Tailwind CSS, Git, SQL"
            aria-invalid={Boolean(errors.skillsInput)}
            aria-describedby={errors.skillsInput ? 'skills-input-error' : 'skills-input-helper'}
            className={inputClassName(Boolean(errors.skillsInput))}
            {...register('skillsInput')}
          />
        </FormField>
      </SectionAccordion>

      <SectionAccordion
        title="Projects"
        subtitle={
          projectFields.length === 1
            ? '1 entry'
            : `${projectFields.length} entries`
        }
        open={openSections.projects}
        onToggle={() => onToggleSection('projects')}
      >
        <div className="space-y-4">
          {projectFields.length === 0 ? (
            <p className="text-sm text-muted-ink">
              No projects added yet. Add class or personal projects to highlight your work.
            </p>
          ) : (
            <div className="space-y-3">
              {projectFields.map((field, index) => {
                const nameId = `project-${index}-name`;
                const descId = `project-${index}-description`;
                const urlId = `project-${index}-url`;

                return (
                  <RepeatableEntryCard
                    key={field.id}
                    label="Project"
                    index={index}
                    onRemove={() => removeProject(index)}
                  >
                    <FormField
                      id={nameId}
                      label="Project name"
                      error={errors.projects?.[index]?.name?.message}
                    >
                      <input
                        id={nameId}
                        type="text"
                        placeholder="Campus Study Finder"
                        className={inputClassName(Boolean(errors.projects?.[index]?.name))}
                        {...register(`projects.${index}.name`)}
                      />
                    </FormField>

                    <FormField
                      id={descId}
                      label="Short description"
                      error={errors.projects?.[index]?.description?.message}
                    >
                      <textarea
                        id={descId}
                        rows={3}
                        placeholder="Built a searchable directory of study spaces with accessible filters..."
                        className={textareaClassName(
                          Boolean(errors.projects?.[index]?.description),
                        )}
                        {...register(`projects.${index}.description`)}
                      />
                    </FormField>

                    <FormField
                      id={urlId}
                      label="Project URL (optional)"
                      error={errors.projects?.[index]?.url?.message}
                    >
                      <input
                        id={urlId}
                        type="url"
                        placeholder="https://github.com/maya-nair-demo/campus-study-finder"
                        aria-invalid={Boolean(errors.projects?.[index]?.url)}
                        aria-describedby={
                          errors.projects?.[index]?.url ? `${urlId}-error` : undefined
                        }
                        className={inputClassName(Boolean(errors.projects?.[index]?.url))}
                        {...register(`projects.${index}.url`)}
                      />
                    </FormField>
                  </RepeatableEntryCard>
                );
              })}
            </div>
          )}

          <Button
            variant="outline"
            onClick={() => appendProject(createEmptyProjectEntry())}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add project</span>
          </Button>
        </div>
      </SectionAccordion>
    </div>
  );
}
