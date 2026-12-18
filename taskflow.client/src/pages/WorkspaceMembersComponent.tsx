import "../style/Workspace.css";

import { useDeleteMember, useWorkspaceMembers } from "../hooks/useWorkspace";
import Row from "react-bootstrap/esm/Row";
import Col from "react-bootstrap/esm/Col";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserXmark } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import DeleteModalComponent from "../components/DeleteModalComponent";
import { motion } from "framer-motion";

const WorkspaceMembersComponent = () => {

   const{
       data: workspaceMembers,
       isLoading,
       isError,
       error
   }= useWorkspaceMembers();

   const [isModal, setIsModal] = useState(false);
   const [memberId, setMemberId] = useState("");

   const useDeleteMemberMutation =useDeleteMember();
   const deleteMemberHandle =() => {
       console.log("user ıd: ", memberId)
       useDeleteMemberMutation.mutate(memberId, {onSuccess:()=> setIsModal(false), onError: ()=> alert("Hata")});        
   }

    if (isLoading) {
        return <div>Loading...</div>;
    }
    
    if (isError) {
        return <div>Error: {error.message}</div>;
    }

      return (
        <motion.div className="workspace-members-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="projects-header">
                <div>
                    <h1>Üyeler</h1>
                    <p>Eklemiş olduğunuz üyeler.</p>
                </div>
               
            </div>
            {workspaceMembers && workspaceMembers.length >0 ? workspaceMembers.map((items) => (
                 <div className="member-items" key={items.userId}>
                     <div className="member-items-detail">
                          <Row>
                            <Col className="col" xs={12} md={6} xl={1}>
                            <div className="user-avatar">
                                 {items.listMemberUsers.avatarUrl
                                    ? (
                                    <div className="avatar-detail">
                                    <div className="avatar">
                                        <img src={items.listMemberUsers.avatarUrl} alt="Üye avatarı" />
                                    
                                    </div></div>)
                                    : ( 
                                    <div className="avatar-null">
                                        <div className="avatar-detail">
                                        <span className="avatar theme-primary">{items.listMemberUsers.userName.charAt(0)}</span>
                                         
                                         {/* <img src="https://github.com/mdo.png" className="chip-img" width="16" height="16" alt=""/> */}

                                        </div>
                                    </div>)
                                }
                            </div>
                               
                            </Col>
                              <Col className="col" xs={12} md={6} xl={3}>{items.listMemberUsers.userName} {items.listMemberUsers.surname}</Col>
                               <Col className="col" xs={12} md={6} xl={3}>{items.listMemberUsers.email}</Col>
                               <Col className="col delete-col" >
                                   <div className="member-delete">
                                      <button type="submit" className="btn" onClick={() => {setIsModal(true), setMemberId(items.id)}}><FontAwesomeIcon icon={faUserXmark} /></button>
                                   </div>
                               </Col>
                          </Row>
                        
                     </div>

                    
                 </div>
            )):(
                 <div className="member-items">
                     <div className="member-items-detail">
                          <Row>
                            <Col className="col">
                                <div style={{color:"#636363"}}>
                                    Henüz bir üye eklemediniz.
                                </div>
                               
                            </Col>
                          </Row>
                     </div>

                 </div>
            )}
            <DeleteModalComponent
                setIsModalOpen= {isModal}
                deleteSubmit={()=> deleteMemberHandle()}
                description= "Üyeyi silmek istediğinize emin misiniz?"
                onClose= {() => setIsModal(false)}
                ></DeleteModalComponent>

        </motion.div>
      );
};

export default WorkspaceMembersComponent;