import { useEffect, useState } from "react";

import ProjectModal from "../Dashboard/ProjectModal";
import ProjectCard from "../Dashboard/ProjectCard";
import DashboardLayout from "../../components/layout/DashboardLayout";
import ClientInvoiceModal from "../../components/ClientInvoiceModal";

import {
  getProjects,
  deleteProject,
} from "../services/projectService";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

const [invoiceProject, setInvoiceProject] = useState(null);

  const loadProjects = async () => {
    try {
      setLoading(true);

      const data = await getProjects();

      setProjects(data.projects);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Delete this project?"
    );

    if (!confirmed) return;

    try {
      await deleteProject(id);
      loadProjects();
    } catch (err) {
      console.error(err);
      alert("Failed to delete project");
    }
  };

  const handleEdit = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    setShowModal(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);



  const handleInvoice = (project) => {
    console.log("Invoice clicked:", project);
  
    setInvoiceProject(project);
    setShowInvoiceModal(true);
  };
  return (
    <DashboardLayout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            Projects
          </h1>

          <p className="text-slate-500">
            Manage all your construction projects.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedProject(null);
            setShowModal(true);
          }}
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          + New Project
        </button>
      </div>

      {loading ? (
        <h2>Loading projects...</h2>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-semibold">
            No projects yet
          </h2>

          <p className="mt-2 text-slate-500">
            Click "New Project" to create your first project.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onInvoice={handleInvoice}
            />
          ))}
        </div>
      )}

      <ProjectModal
        open={showModal}
        project={selectedProject}
        onClose={handleCloseModal}
        onCreated={loadProjects}
      />

<ClientInvoiceModal
    open={showInvoiceModal}
    project={invoiceProject}
    onClose={() => setShowInvoiceModal(false)}
/>
    </DashboardLayout>
  );
}