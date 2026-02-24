export const actualizarUsuario = async (id, nuevosDatos) => {
    try {
        const respuesta = await fetch(`http://localhost:3001/usuarios/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevosDatos)
        });

        if (!respuesta.ok) throw new Error("Error al actualizar");

        const usuarioActualizado = await respuesta.json();
        return usuarioActualizado;
    } catch (error) {
        console.error("Hubo un problema:", error);
    }
}