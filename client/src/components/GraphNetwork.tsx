import { useEffect, useState } from "react";
import ForceGraph2D from "react-force-graph-2d";

const API_URL = import.meta.env.VITE_API_URL;

type GraphNode = {
  id: string;
  label: string;
  name: string;
};

type GraphLink = {
  source: string;
  target: string;
  type: string;
};

type GraphData = {
  nodes: GraphNode[];
  links: GraphLink[];
};

type Props = {
  onDeveloperClick: (developer: {
    id: string;
    name: string;
    role: string;
  }) => void;
};

export default function GraphNetwork({
  onDeveloperClick
}: Props) {
  const [data, setData] = useState<GraphData>({
    nodes: [],
    links: []
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGraph() {
      try {
        const response = await fetch(
          `${API_URL}/graph`
        );

        if (!response.ok) {
          throw new Error("Failed to load graph");
        }

        const graph = await response.json();

        setData(graph);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadGraph();
  }, []);

  if (loading) {
    return (
      <div className="graph-loading">
        Loading network...
      </div>
    );
  }

  return (
    <div className="graph-container">
      <ForceGraph2D
        graphData={data}
        nodeLabel={(node: any) =>
          `${node.label}: ${node.name}`
        }
        linkLabel={(link: any) => link.type}
        nodeRelSize={6}
        linkDirectionalArrowLength={4}
        linkDirectionalArrowRelPos={1}
        cooldownTicks={100}
        onNodeClick={(node: any) => {
          if (node.label !== "Developer") {
            return;
          }

          onDeveloperClick({
            id: node.id,
            name: node.name,
            role: "Developer"
          });
        }}
        onEngineStop={() => {
          // Graph automatically settles after loading
        }}
      />
    </div>
  );
}