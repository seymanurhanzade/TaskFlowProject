import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faPlus,
    faFolder,
    faListCheck,
    faCalendar,
} from "@fortawesome/free-solid-svg-icons";

import "../style/Projects.css";
import { useCreateProject, useDelete, useProject, useUpdateProject } from "../hooks/useProject";
import { useState } from "react";
import type { CreateProjectModel, UpdateProjectModel } from "../model/ProjectModel";
import DeleteandEditButtonsComponent from "../components/DeleteandEditButtonsComponent";
import DeleteModalComponent from "../components/DeleteModalComponent";
import { Link } from "react-router-dom";
import CreateProjectModalComponent from "../components/CreateProjectModalComponent";
import UpdateProjectModalComponent from "../components/UpdateProjectModalComponent";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";

function ProjectsComponent() {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [selectedId, setSelectedId] = useState("");
    const [deleteModal, setDeleteModal] = useState(false);

    const createProjectMutation = useCreateProject();
    const updateProjectMutation = useUpdateProject();
    const deleteProjectMutation = useDelete();


    const {
        data: projects,
        isLoading,
        isError,
        error
    } = useProject();

    const createProjectSubmit = (dataProject: CreateProjectModel) => {
        createProjectMutation.mutate(dataProject, { onSuccess: () => {setIsModalOpen(false), toast.success('Projen oluşturuldu.')}, onError: ()=> toast.error("Proje oluşurken bir sorun oluştu.") });
    }

    const updateProjectSubmit = (updateProject: UpdateProjectModel) => {
        updateProjectMutation.mutate({
            id: selectedId,
            model: updateProject
        },  {onSuccess: () => {setIsUpdateModalOpen(false), toast.success('Projen güncellendi.')}, onError: () => toast.error("Bir sorun oluştu. Lütfen daha sonra tekrar deneyin.")});
    }
    
    const deleteHandle = () => {
        deleteProjectMutation.mutate(selectedId, {onSuccess: () => toast.success('Projen silindi.'), onError: () => toast.error("Bir sorun oluştu. Lütfen daha sonra tekrar deneyin.")});
    }

    if (isLoading) {
        return <div>Yükleniyor...</div>
    }
    if (isError) {
        return <div>Bir hata oluştur. {error.message}</div>
    }

    return (
        <motion.div className="projects-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <Toaster  
            position="top-right"
            reverseOrder={true}
        />
            <div className="projects-header">
                <div>
                    <h1>Projelerim</h1>
                    <p>Tüm projelerini buradan görüntüle ve yönet.</p>
                </div>
                <button className="projects-add-btn" onClick={() => setIsModalOpen(true)} >
                    <FontAwesomeIcon icon={faPlus} />Yeni Proje
                </button>

            </div>


            {/* Statistics */}
            <div className="projects-statistics">

                <div className="projects-stat-card">

                    <div className="projects-stat-icon purple">
                        <FontAwesomeIcon icon={faFolder} />
                    </div>

                    <div>
                        <span>Toplam Proje</span>
                        <strong>6</strong>
                    </div>

                </div>


                <div className="projects-stat-card">

                    <div className="projects-stat-icon green">
                        <FontAwesomeIcon icon={faFolder} />
                    </div>

                    <div>
                        <span>Aktif Proje</span>
                        <strong>3</strong>
                    </div>

                </div>


                <div className="projects-stat-card">

                    <div className="projects-stat-icon blue">
                        <FontAwesomeIcon icon={faListCheck} />
                    </div>

                    <div>
                        <span>Toplam Görev</span>
                        <strong>42</strong>
                    </div>

                </div>


                <div className="projects-stat-card">

                    <div className="projects-stat-icon orange">
                        <FontAwesomeIcon icon={faCalendar} />
                    </div>

                    <div>
                        <span>Yaklaşan</span>
                        <strong>2</strong>
                    </div>

                </div>

            </div>


            {/* Toolbar */}
            <div className="projects-toolbar">

                <div className="projects-tabs">

                    <button className="project-tab active">
                        Tümü
                    </button>

                    <button className="project-tab">
                        Aktif
                    </button>

                    <button className="project-tab">
                        Tamamlanan
                    </button>

                </div>


                <select className="project-sort">

                    <option>Son Eklenen</option>

                    <option>İsme Göre</option>

                    <option>İlerlemeye Göre</option>

                </select>

            </div>


            {/* Project Grid */}
            <div className="projects-grid">
                {/* Project 1 */}
                {projects?.map((prj) => (
                    <div key={prj.id}>
                       
                            <div className="project-card"> 
                                <div className="project-card-header">
                                    <div className="project-main-icon purple">
                                        <FontAwesomeIcon icon={faFolder} />
                                    </div>
                                    <button className="project-more">
                                       <DeleteandEditButtonsComponent
                                            onDelete= {()=> {setDeleteModal(true); setSelectedId(prj.id)}}
                                            onUpdate= {() => {setSelectedId(prj.id); setIsUpdateModalOpen(true)}}
                                       ></DeleteandEditButtonsComponent>
                                    </button>
                                    
                                </div> 
                                <Link to={`/project-detail/${prj.id}`} className="nav-link">
                                <div className="project-card-content">
                                    <h2>{prj.title}</h2>
                                    <p>{prj.description}</p>
                                    <div className="project-progress">
                                        <div className="project-progress-bar purple" style={{ width: "75%" }}></div>
                                    </div>
                                    <div className="project-meta">
                                        <span>
                                            <FontAwesomeIcon icon={faListCheck} />
                                            15 / 20 görev
                                        </span>
                                        <span>
                                            <FontAwesomeIcon icon={faCalendar} />
                                            {new Date(prj.createdAt).toLocaleDateString("tr-TR")}
                                        </span>
                                    </div>
                                </div> 
                                </Link>
                                <div className="project-card-footer">
                                    <div className="project-members">
                                        <div className="member">Ş</div>
                                    </div>
                                    <span className="project-status active-status">
                                        Aktif
                                    </span>
                                </div>
                            </div> 
                       
                    </div>
                ))}
                

                {/* Create Project Card */}
                <button type="submit" className="create-project-card" onClick={() => setIsModalOpen(true)}  >
                    <div className="create-project-icon"><FontAwesomeIcon icon={faPlus} /></div>
                    <strong>Yeni Proje Oluştur</strong>
                    <span>Yeni bir proje oluşturarak çalışmalarını organize et.</span>
                </button>

            </div>
            <CreateProjectModalComponent
            isModalOpen= {isModalOpen}
            onClose = {() => setIsModalOpen(false)}
            handleSubmit = {createProjectSubmit}
            >
            </CreateProjectModalComponent>
            <UpdateProjectModalComponent
                isModalOpen= {isUpdateModalOpen}
                onClose= {() => setIsUpdateModalOpen(false)}
                handleSubmit = {updateProjectSubmit}
                >
         </UpdateProjectModalComponent>
         <DeleteModalComponent
            setIsModalOpen = {deleteModal}
            deleteSubmit = {() => deleteHandle()}
            onClose = {()=> setDeleteModal(false)}
            description= "Projeyi silmek istediğinize emin misiniz?"
        ></DeleteModalComponent>
         
        </motion.div>
    );
}

export default ProjectsComponent;