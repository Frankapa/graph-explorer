export const GET_ALL_DEVELOPERS = `
  MATCH (d:Developer)
  RETURN d
  ORDER BY d.name
`;

export const GET_ALL_PROJECTS = `
  MATCH (p:Project)
  RETURN p
  ORDER BY p.name
`;

export const GET_ALL_TECHNOLOGIES = `
  MATCH (t:Technology)
  RETURN t
  ORDER BY t.name
`;

export const GET_DEVELOPER_PROFILE = `
  MATCH (d:Developer {id: $developerId})

  OPTIONAL MATCH (d)-[:HAS_SKILL]->(skill:Technology)

  OPTIONAL MATCH (d)-[:WORKS_ON]->(project:Project)

  RETURN
    d,
    collect(DISTINCT skill) AS skills,
    collect(DISTINCT project) AS projects
`;

export const GET_DEVELOPER_PROJECT_TECHNOLOGIES = `
  MATCH (d:Developer {id: $developerId})
        -[:WORKS_ON]->(p:Project)
        -[:USES]->(t:Technology)

  RETURN
    d.name AS developer,
    p.name AS project,
    collect(t.name) AS technologies
  ORDER BY p.name
`;

export const GET_SIMILAR_DEVELOPERS = `
  MATCH (selected:Developer {id: $developerId})
        -[:HAS_SKILL]->(technology:Technology)
        <-[:HAS_SKILL]-(other:Developer)

  WHERE selected <> other

  RETURN
    other.id AS id,
    other.name AS name,
    other.role AS role,
    collect(DISTINCT technology.name) AS sharedSkills,
    count(DISTINCT technology) AS similarity
  ORDER BY similarity DESC
`;

export const GET_TECHNOLOGY_NETWORK = `
  MATCH (t:Technology {name: $technologyName})

  OPTIONAL MATCH (d:Developer)-[:HAS_SKILL]->(t)

  OPTIONAL MATCH (p:Project)-[:USES]->(t)

  RETURN
    t,
    collect(DISTINCT d) AS developers,
    collect(DISTINCT p) AS projects
`;

export const GET_GRAPH = `
  MATCH (n)
  OPTIONAL MATCH (n)-[r]->(m)
  RETURN
    collect(DISTINCT {
      id: coalesce(n.id, elementId(n)),
      label: labels(n)[0],
      name: n.name,
      role: n.role
    }) AS nodes,

    collect(DISTINCT CASE
      WHEN m IS NOT NULL THEN {
        source: coalesce(n.id, elementId(n)),
        target: coalesce(m.id, elementId(m)),
        type: type(r)
      }
    END) AS relationships
`;