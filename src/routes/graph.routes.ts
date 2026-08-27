import { Router } from "express";
import { driver } from "../config/database.js";
import {
  GET_ALL_DEVELOPERS,
  GET_ALL_PROJECTS,
  GET_ALL_TECHNOLOGIES,
  GET_DEVELOPER_PROFILE,
  GET_DEVELOPER_PROJECT_TECHNOLOGIES,
  GET_SIMILAR_DEVELOPERS,
  GET_TECHNOLOGY_NETWORK,
  GET_GRAPH
} from "../queries/graph.queries.js";

const router = Router();

router.get("/developers", async (_req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(GET_ALL_DEVELOPERS);

    res.json(
      result.records.map((record) => record.get("d").properties)
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch developers" });
  } finally {
    await session.close();
  }
});

router.get("/projects", async (_req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(GET_ALL_PROJECTS);

    res.json(
      result.records.map((record) => record.get("p").properties)
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch projects" });
  } finally {
    await session.close();
  }
});

router.get("/technologies", async (_req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(GET_ALL_TECHNOLOGIES);

    res.json(
      result.records.map((record) => record.get("t").properties)
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch technologies" });
  } finally {
    await session.close();
  }
});

router.get("/developers/:id", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(
      GET_DEVELOPER_PROFILE,
      { developerId: req.params.id }
    );

    if (result.records.length === 0) {
      return res.status(404).json({
        message: "Developer not found"
      });
    }

    const record = result.records[0];

    res.json({
      developer: record.get("d").properties,
      skills: record.get("skills").map((node: any) => node.properties),
      projects: record.get("projects").map((node: any) => node.properties)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch developer"
    });
  } finally {
    await session.close();
  }
});

router.get("/developers/:id/technologies", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(
      GET_DEVELOPER_PROJECT_TECHNOLOGIES,
      { developerId: req.params.id }
    );

    res.json(
      result.records.map((record) => ({
        developer: record.get("developer"),
        project: record.get("project"),
        technologies: record.get("technologies")
      }))
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch project technologies"
    });
  } finally {
    await session.close();
  }
});

router.get("/developers/:id/similar", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(
      GET_SIMILAR_DEVELOPERS,
      { developerId: req.params.id }
    );

    res.json(
      result.records.map((record) => ({
        id: record.get("id"),
        name: record.get("name"),
        role: record.get("role"),
        sharedSkills: record.get("sharedSkills"),
        similarity: record.get("similarity").toNumber()
      }))
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to find similar developers"
    });
  } finally {
    await session.close();
  }
});

router.get("/technologies/:name/network", async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(
      GET_TECHNOLOGY_NETWORK,
      { technologyName: req.params.name }
    );

    if (result.records.length === 0) {
      return res.status(404).json({
        message: "Technology not found"
      });
    }

    const record = result.records[0];

    res.json({
      technology: record.get("t").properties,
      developers: record
        .get("developers")
        .map((node: any) => node.properties),
      projects: record
        .get("projects")
        .map((node: any) => node.properties)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch technology network"
    });
  } finally {
    await session.close();
  }
});

router.get("/graph", async (_req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(GET_GRAPH);

    const record = result.records[0];

    const nodes = record.get("nodes");

    const relationships = record
      .get("relationships")
      .filter((relationship: any) => relationship !== null);

    res.json({
      nodes,
      links: relationships
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch graph"
    });
  } finally {
    await session.close();
  }
});

export default router;