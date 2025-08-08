import settings from "@/lib/settings";

export async function getReports() {
    try {
      const response = await fetch(`${settings.URL}/api/request`)

      if (!response.ok) {
        throw new Error(`Error: ${response.status} - ${response.statusText}`)
      }

      const data = await response.json()
      console.log("API Response (GET):", data) // Para depurar la estructura de datos

      return Array.isArray(data) ? data : data.results || data.data || []
    } catch (error) {
      console.error("Error fetching reports:", error)
      throw error
    }
  }

  export async function createReport(pokemonType, count) {
    
    let json;
    if (!count){
      json = JSON.stringify({pokemon_type: pokemonType})
    }else{
      json = JSON.stringify({pokemon_type: pokemonType, sample_size: count})
    } 

    try {
      const response = await fetch(`${settings.URL}/api/request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pokemon_type: pokemonType,
          sample_size: count
        }),
      })

      if (!response.ok) {
        throw new Error(`Error: ${response.status} - ${response.statusText}`)
      }

      const data = await response.json()
      console.log("API Response (POST):", data) // Para depurar la respuesta

      return data
    } catch (error) {
      console.error("Error creating report:", error)
      throw error
    }
  }

  export async function deleteReport(reportId) {
  
    try {
      const response = await fetch(`${settings.URL}/api/request/${reportId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (data.response === 1) {
        alert('Elemento eliminado correctamente');
        return true
      } else {
        alert('No se pudo eliminar el elemento.');
        return false
      }
    } catch (error) {
      console.error('Error al eliminar:', error);
      alert('Hubo un error al eliminar el elemento.');
      return false
    }
  }