import { useState } from 'react';
import { Link } from 'react-router-dom';
import { featuredProjects, projects } from '@/data/projects';
import { ArrowUpRight, Github } from 'lucide-react';

const technologies = [...new Set(projects.flatMap(project => project.tags))].sort();

export const Projects = ({ catalog = false }: { catalog?: boolean }) => {
  const [query, setQuery] = useState('');
  const [technology, setTechnology] = useState('');
  const searchTerm = query.trim().toLowerCase();
  const visibleProjects = catalog
    ? projects.filter(project =>
        (!technology || project.tags.includes(technology)) &&
        [project.title, project.description, ...project.tags].some(value =>
          value.toLowerCase().includes(searchTerm),
        ),
      )
    : featuredProjects;

  return (
    <>
      <section id='projects' className='py-32 relative overflow-hidden'>
        {/* bg glows */}
        <div className='absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl' />
        <div className='absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl' />
        <div className='container mx-auto px-6 relative z-10'>
          <div className='text-center mx-auto max-w-3xl mb-16'>
            {catalog ? (
              <>
                <Link to='/#projects' className='text-primary hover:underline'>
                  ← Back to featured work
                </Link>
                <h1 className='text-4xl md:text-5xl font-bold mt-4'>All Projects</h1>
              </>
            ) : <>
            <span className='text-secondary-foreground text-sm font-medium tracking-wider uppercase'>
              Featured Work
            </span>
            <h2 className='text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground'>
              Projects that{' '}
              <span className='font-serif italic font-normal text-white'>
                {' '}
                make an impact.
              </span>
            </h2>
            <p className='text-muted-foreground animate-fade-in animation-delay-200'>
              A selection of my recent work, from complex web applications to
              innovative tools that solve real-world problems.
            </p>
            </>}
          </div>
          {catalog && (
            <div className='flex flex-wrap gap-4 mb-8'>
              <label className='flex flex-col gap-2 flex-1 min-w-48'>
                Search projects
                <input type='search' value={query} onChange={event => setQuery(event.target.value)}
                  className='rounded-lg bg-surface border border-border px-4 py-2' />
              </label>
              <label className='flex flex-col gap-2'>
                Technology
                <select value={technology} onChange={event => setTechnology(event.target.value)}
                  className='rounded-lg bg-surface border border-border px-4 py-2'>
                  <option value=''>All technologies</option>
                  {technologies.map(tag => <option key={tag}>{tag}</option>)}
                </select>
              </label>
              <p role='status' className='w-full text-muted-foreground'>
                {visibleProjects.length ? `${visibleProjects.length} projects found` : 'No projects match your filters.'}
              </p>
            </div>
          )}
          {/* project grid */}
          <div className='grid md:grid-cols-2 gap-8'>
            {visibleProjects.map((project, index) => (
              <div
                key={project.title}
                className='group glass rounded-2xl overflow-hidden animate-fade-in md:span-1'
                style={{ animationDelay: `${(index + 1) * 200}ms` }}
              >
                <div className='relative overflow-hidden aspect-video'>
                  {project.image ? <img
                    loading='lazy'
                    src={project.image}
                    alt={project.title}
                    className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
                  /> : (
                    <div className='flex h-full flex-col justify-center gap-3 bg-linear-to-br from-surface via-card to-primary/20 px-8 text-foreground'>
                      <span className='text-xs font-medium uppercase tracking-widest text-primary'>Salon CRM</span>
                      <span className='text-3xl font-semibold'>ПРО красоту</span>
                      <span className='text-sm text-muted-foreground'>Online booking · Appointment management</span>
                    </div>
                  )}
                  <div className='absolute inset-0 bg-linear-to-t from-card via-card/50 to-transparent opacity-60' />
                  {/* overlay links */}
                  <div className='absolute inset-0 flex items-center justify-center gap-4 opacity-100 md:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300'>
                    <a
                      href={project.link}
                      aria-label={project.linkLabel ?? `Open ${project.title} demo`}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-colors duration-300'
                    >
                      <ArrowUpRight className='w-5 h-5' />
                    </a>
                    {project.github && <a
                      href={project.github}
                      aria-label={`View ${project.title} on GitHub`}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-colors duration-300'
                    >
                      <Github />
                    </a>}
                  </div>
                </div>

                {/* content */}
                <div className='p-6 space-y-4'>
                  <div className='flex items-start justify-between'>
                    <h3 className='text-xl font-semibold group-hover:text-primary transition-colors'>
                      {project.title}
                    </h3>
                    <ArrowUpRight className='w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 translate-all' />
                  </div>
                  <p className='text-muted-foreground text-sm'>
                    {project.description}
                  </p>
                  <div className='flex flex-wrap gap-2'>
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className='px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300'
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {!catalog && <div className='text-center mt-12 animate-fade-in animation-delay-500'>
            <Link to='/projects' className='inline-flex items-center gap-2 rounded-full border border-border px-8 py-4 text-lg font-medium hover:border-primary focus-visible:ring-2 focus-visible:ring-primary'>
              View All Projects
              <span aria-hidden='true'>→</span>
            </Link>
          </div>}
        </div>
      </section>
    </>
  );
};
