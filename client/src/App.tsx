import { useEffect, useState } from "react";
import {
  Users,
  FolderKanban,
  Code2,
  Network,
  ArrowRight,
  Search,
  ChevronLeft,
  BriefcaseBusiness,
  Sparkles
} from "lucide-react";
import "./index.css";
import GraphNetwork from "./components/GraphNetwork";

const API_URL = import.meta.env.VITE_API_URL;

type Developer = {
  id: string;
  name: string;
  role: string;
};

type Project = {
  id: string;
  name: string;
  description: string;
};

type Technology = {
  name: string;
};

type DeveloperProfile = {
  developer: Developer;
  skills: Technology[];
  projects: Project[];
};

type ProjectTechnology = {
  developer: string;
  project: string;
  technologies: string[];
};

type SimilarDeveloper = {
  id: string;
  name: string;
  role: string;
  sharedSkills: string[];
  similarity: number;
};

function App() {
  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [technologies, setTechnologies] = useState<Technology[]>([]);

  const [selectedDeveloper, setSelectedDeveloper] =
    useState<Developer | null>(null);

  const [profile, setProfile] =
    useState<DeveloperProfile | null>(null);

  const [projectTechnologies, setProjectTechnologies] =
    useState<ProjectTechnology[]>([]);

  const [similarDevelopers, setSimilarDevelopers] =
    useState<SimilarDeveloper[]>([]);

  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);

        const [
          developersRes,
          projectsRes,
          technologiesRes
        ] = await Promise.all([
          fetch(`${API_URL}/developers`),
          fetch(`${API_URL}/projects`),
          fetch(`${API_URL}/technologies`)
        ]);

        if (
          !developersRes.ok ||
          !projectsRes.ok ||
          !technologiesRes.ok
        ) {
          throw new Error("Failed to load graph data");
        }

        const [
          developersData,
          projectsData,
          technologiesData
        ] = await Promise.all([
          developersRes.json(),
          projectsRes.json(),
          technologiesRes.json()
        ]);

        setDevelopers(developersData);
        setProjects(projectsData);
        setTechnologies(technologiesData);
      } catch (error) {
        console.error(error);
        setError(
          "Unable to connect to the Graph Explorer API."
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  async function openDeveloper(developer: {
  id: string;
  name: string;
  role: string;
}) {
    try {
      setSelectedDeveloper(developer);
      setProfileLoading(true);

      const [
        profileRes,
        technologiesRes,
        similarRes
      ] = await Promise.all([
        fetch(`${API_URL}/developers/${developer.id}`),
        fetch(
          `${API_URL}/developers/${developer.id}/technologies`
        ),
        fetch(
          `${API_URL}/developers/${developer.id}/similar`
        )
      ]);

      if (
        !profileRes.ok ||
        !technologiesRes.ok ||
        !similarRes.ok
      ) {
        throw new Error("Failed to load developer profile");
      }

      const [
        profileData,
        technologiesData,
        similarData
      ] = await Promise.all([
        profileRes.json(),
        technologiesRes.json(),
        similarRes.json()
      ]);

      setProfile(profileData);
      setProjectTechnologies(technologiesData);
      setSimilarDevelopers(similarData);
    } catch (error) {
      console.error(error);
    } finally {
      setProfileLoading(false);
    }
  }

  function closeDeveloper() {
    setSelectedDeveloper(null);
    setProfile(null);
    setProjectTechnologies([]);
    setSimilarDevelopers([]);
  }

  const normalizedSearch = searchQuery.trim().toLowerCase();

const filteredDevelopers = developers.filter(
  (developer) =>
    developer.name.toLowerCase().includes(normalizedSearch) ||
    developer.role.toLowerCase().includes(normalizedSearch)
);

const filteredProjects = projects.filter(
  (project) =>
    project.name.toLowerCase().includes(normalizedSearch) ||
    project.description.toLowerCase().includes(normalizedSearch)
);

const filteredTechnologies = technologies.filter(
  (technology) =>
    technology.name.toLowerCase().includes(normalizedSearch)
);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader" />
        <p>Loading graph data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <Network size={42} />
        <h2>Connection unavailable</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    );
  }

  if (selectedDeveloper) {
    return (
      <DeveloperView
        developer={selectedDeveloper}
        profile={profile}
        projectTechnologies={projectTechnologies}
        similarDevelopers={similarDevelopers}
        loading={profileLoading}
        onBack={closeDeveloper}
        onDeveloperClick={openDeveloper}
      />
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Network size={20} />
          </div>

          <div>
            <strong>Graph Explorer</strong>
            <span>Knowledge Network</span>
          </div>
        </div>

        <nav>
          <a className="active" href="#overview">
            <Network size={18} />
            Overview
          </a>

          <a href="#developers">
            <Users size={18} />
            Developers
          </a>

          <a href="#projects">
            <FolderKanban size={18} />
            Projects
          </a>

          <a href="#technologies">
            <Code2 size={18} />
            Technologies
          </a>
        </nav>

        <div className="sidebar-footer">
          <span>Powered by</span>
          <strong>CognoDB</strong>
        </div>
      </aside>

      <main className="main" id="overview">
        <header className="topbar">
          <div>
            <p className="eyebrow">Knowledge network</p>
            <h1>Explore connections</h1>
            <p className="subtitle">
              Discover relationships between developers,
              projects and technologies.
            </p>
          </div>

          <div className="search">
            <Search size={18} />

            <input
              placeholder="Search the network..."
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
                  }
            />
          </div>
        </header>

        <section className="stats">
          <StatCard
            icon={<Users size={20} />}
            label="Developers"
            value={developers.length}
          />

          <StatCard
            icon={<FolderKanban size={20} />}
            label="Projects"
            value={projects.length}
          />

          <StatCard
            icon={<Code2 size={20} />}
            label="Technologies"
            value={technologies.length}
          />
        </section>

        <section className="content-grid" id="developers">
          <div className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">People</p>
                <h2>Developers</h2>
              </div>
            </div>

            <div className="developer-list">
                {filteredDevelopers.length === 0 ? (
              <div className="empty-state">
                <Users size={28} />
                  <p>No developers found.</p>
              </div>
                ) : (
              filteredDevelopers.map((developer) => (
                <button
                  className="developer developer-button"
                  key={developer.id}
                  onClick={() => openDeveloper(developer)}
                >
                    <div className="avatar">
                      {developer.name.charAt(0)}
                    </div>

                    <div>
                  <strong>{developer.name}</strong>
                  <span>{developer.role}</span>
                  </div>

                    <ArrowRight size={17} />
                </button>
              ))
            )}
          </div>
          </div>

          <div className="panel" id="projects">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Work</p>
                <h2>Projects</h2>
              </div>
            </div>

            <div className="project-list">
                {filteredProjects.length === 0 ? (
              <div className="empty-state">
                <FolderKanban size={28} />
                <p>No projects found.</p>
              </div>
                ) : (
              filteredProjects.map((project) => (
              <div
                className="project"
                key={project.id}
              >
                <div className="project-icon">
                  <FolderKanban size={18} />
                </div>

              <div>
                  <strong>{project.name}</strong>
                  <span>{project.description}</span>
              </div>
            </div>
                ))
              )}
          </div>
          </div>
        </section>

        <section className="panel graph-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Network visualization</p>
              <h2>Explore the knowledge graph</h2>
            </div>

            <Network size={20} />
          </div>

          <p className="graph-description">
            Explore how developers, projects and technologies
            are connected.
          </p>

          <GraphNetwork
            onDeveloperClick={openDeveloper}
          />
        </section>

        <section className="panel technologies-panel" id="technologies">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Stack</p>
              <h2>Technologies in the network</h2>
            </div>
          </div>

          {filteredTechnologies.length === 0 ? (
            <div className="empty-state">
              <Code2 size={28} />
              <p>No technologies found.</p>
            </div>
          ) : (
            <div className="technology-grid">
              {filteredTechnologies.map((technology) => (
                <div
                  className="technology"
                  key={technology.name}
                >
                  <Code2 size={18} />
                  <span>{technology.name}</span>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>

      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function DeveloperView({
  developer,
  profile,
  projectTechnologies,
  similarDevelopers,
  loading,
  onBack,
  onDeveloperClick
}: {
  developer: Developer;
  profile: DeveloperProfile | null;
  projectTechnologies: ProjectTechnology[];
  similarDevelopers: SimilarDeveloper[];
  loading: boolean;
  onBack: () => void;
  onDeveloperClick: (developer: Developer) => void;
}) {
  if (loading || !profile) {
    return (
      <div className="loading-screen">
        <div className="loader" />
        <p>Exploring connections...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Network size={20} />
          </div>

          <div>
            <strong>Graph Explorer</strong>
            <span>Knowledge Network</span>
          </div>
        </div>

        <nav>
          <a
            className="active"
            onClick={onBack}
          >
            <Network size={18} />
            Overview
          </a>
        </nav>

        <div className="sidebar-footer">
          <span>Powered by</span>
          <strong>CognoDB</strong>
        </div>
      </aside>

      <main className="main">
        <button
          className="back-button"
          onClick={onBack}
        >
          <ChevronLeft size={18} />
          Back to overview
        </button>

        <header className="profile-header">
          <div className="profile-avatar">
            {developer.name.charAt(0)}
          </div>

          <div>
            <p className="eyebrow">
              Developer profile
            </p>

            <h1>{developer.name}</h1>

            <p className="subtitle">
              {developer.role}
            </p>
          </div>
        </header>

        <section className="profile-grid">
          <div className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Connections</p>
                <h2>Skills</h2>
              </div>

              <Code2 size={20} />
            </div>

            <div className="technology-grid">
              {profile.skills.map((skill) => (
                <div
                  className="technology"
                  key={skill.name}
                >
                  <Code2 size={16} />
                  {skill.name}
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Connections</p>
                <h2>Projects</h2>
              </div>

              <BriefcaseBusiness size={20} />
            </div>

            <div className="project-list">
              {profile.projects.map((project) => (
                <div
                  className="project"
                  key={project.id}
                >
                  <div className="project-icon">
                    <FolderKanban size={18} />
                  </div>

                  <div>
                    <strong>{project.name}</strong>
                    <span>
                      {project.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        

        <section className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">
                Multi-hop traversal
              </p>

              <h2>
                Technologies used by their projects
              </h2>
            </div>

            <Network size={20} />
          </div>

          <div className="connection-list">
            {projectTechnologies.map((item) => (
              <div
                className="connection"
                key={item.project}
              >
                <div className="connection-project">
                  <strong>{item.project}</strong>
                  <span>uses</span>
                </div>

                <ArrowRight size={18} />

                <div className="connection-technologies">
                  {item.technologies.map(
                    (technology) => (
                      <span
                        className="technology-tag"
                        key={technology}
                      >
                        {technology}
                      </span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">
                Graph recommendation
              </p>

              <h2>Similar developers</h2>
            </div>

            <Sparkles size={20} />
          </div>

          {similarDevelopers.length === 0 ? (
            <div className="empty-state">
              <Users size={28} />
              <p>
                No similar developers found.
              </p>
            </div>
          ) : (
            <div className="similar-grid">
              {similarDevelopers.map((person) => (
                <button
                  className="similar-card"
                  key={person.id}
                  onClick={() =>
                    onDeveloperClick({
                      id: person.id,
                      name: person.name,
                      role: person.role
                    })
                  }
                >
                  <div className="avatar">
                    {person.name.charAt(0)}
                  </div>

                  <div>
                    <strong>{person.name}</strong>

                    <span>{person.role}</span>

                    <small>
                      {person.similarity} shared skill
                      {person.similarity !== 1
                        ? "s"
                        : ""}
                    </small>
                  </div>

                  <ArrowRight size={16} />
                </button>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;