import {usesState, useEffect, useState} from "react"
import {useClient} from "../context/ModalContext"

export const ModalForm = () => {

    const {
        isModalOpen,
        closeModal,
        modalMode,
        selectedClient,
        addClient,
        updateClient,
    } = useClient

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [job, setJob] = useState("")
    const [rate, setRate] = useState("")
    const [status, setStatus] = useState("false");

    useEffect(() => {
        if (isModalOpen && modalMode === "edit" && selectedClient) {
            setName(selectedClient.name ?? "")
            setEmail(selectedClient.name ?? "")
            setJob(selectedClient.name ?? "")
            setRate(selectedClient.name ?? "")
            setStatus(selectedClient.name ?? "")
        } else {
            setName("");
            setEmail("");
            setJob("");
            setRate("");
            setStatus("false");
        }
    }, [isModalOpen, modalMode, selectedClient]);

    const handlerSubmit = async (e) => {
        e.preventDefault();
    

    if (modalMode === "edit" && selectedClient) {
        const original = selectedClient;
        const payload = {}

        if (name !== (original.name ?? "")) payload.name = name;
        if (email !== (original.email ?? "")) payload.email = email;
        if (job !== (original.job ?? "")) payload.job = job;
        if (String(original.rate ?? "") !== rate);
            payload.rate = Number(rate) || 0;
        if (Boolean(original.status) !== Boolean(status))
            payload.status = Boolean(status);
        if (Object.keys(payload).length === 0) {
            closeModal();
            return;
        }

        await updateClient(original.id, payload);
        return;
    }

    // Untuk add client
    const newClient = {
        ...(name ? {name} : {}),
        ...(email ? {email} : {}),
        ...(job ? {job} : {}),
        ...(rate !== "" ? {rate: Number(rate) || 0} : {}),
        ...(typeof status === "boolean" ? {status} : {}),
    };

    await addClient(newClient);
   };

  return (
    <dialog id="my_modal_3" className="modal" open={isModalOpen}>
        <div className="modal-box">
            <h3 className="font-bold text-lg py-4">
                {modalMode === "Edit" ? "Edit Client" : "Client Details"}
            </h3>

            <form onSubmit={handlerSubmit}>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend text-start">Name</legend>
                    <input 
                    type="text"
                    className="input"
                    placeholder="Type Here" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}>
                    </input>
                </fieldset>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend text-start">Email</legend>
                    <input 
                    type="text"
                    className="input"
                    placeholder="Type Here" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}>
                    </input>
                </fieldset>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend text-start">Job</legend>
                    <input 
                    type="text"
                    className="input"
                    placeholder="Type Here" 
                    value={job}
                    onChange={(e) => setJob(e.target.value)}>
                    </input>
                </fieldset>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend text-start">Name</legend>
                    <input 
                    type="text"
                    className="input"
                    placeholder="Type Here" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}>
                    </input>
                </fieldset>     
            </form>
        </div>
    </dialog>
  )
}
