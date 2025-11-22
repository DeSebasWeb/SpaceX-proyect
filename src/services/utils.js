// Formatear fecha a formato legible
export const formatDate = (dateString) => {
  if (!dateString) return 'TBD';
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Formatear fecha corta
export const formatShortDate = (dateString) => {
  if (!dateString) return 'TBD';
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Obtener año de una fecha
export const getYear = (dateString) => {
  if (!dateString) return null;
  return new Date(dateString).getFullYear();
};

// Calcular countdown para próximos lanzamientos
export const getCountdown = (dateString) => {
  if (!dateString) return null;

  const now = new Date().getTime();
  const launchDate = new Date(dateString).getTime();
  const difference = launchDate - now;

  if (difference < 0) return null;

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, total: difference };
};

// Formatear countdown como string
export const formatCountdown = (countdown) => {
  if (!countdown || countdown.total < 0) return 'Lanzado';

  const { days, hours, minutes, seconds } = countdown;

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  } else if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  } else {
    return `${seconds}s`;
  }
};

// Obtener badge variant según el estado del lanzamiento
export const getLaunchStatus = (success, upcoming) => {
  if (upcoming) return { variant: 'info', text: 'Próximo' };
  if (success === true) return { variant: 'success', text: 'Exitoso' };
  if (success === false) return { variant: 'danger', text: 'Fallido' };
  return { variant: 'secondary', text: 'Desconocido' };
};

// Filtrar lanzamientos por búsqueda
export const filterLaunches = (launches, searchTerm, yearFilter, statusFilter) => {
  return launches.filter(launch => {
    const matchesSearch = !searchTerm ||
      launch.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesYear = !yearFilter ||
      getYear(launch.date_utc) === parseInt(yearFilter);

    const matchesStatus = !statusFilter ||
      (statusFilter === 'success' && launch.success === true) ||
      (statusFilter === 'failure' && launch.success === false) ||
      (statusFilter === 'upcoming' && launch.upcoming === true);

    return matchesSearch && matchesYear && matchesStatus;
  });
};

// Obtener años únicos de los lanzamientos
export const getUniqueYears = (launches) => {
  const years = launches
    .map(launch => getYear(launch.date_utc))
    .filter(year => year !== null);
  return [...new Set(years)].sort((a, b) => b - a);
};

// Calcular estadísticas
export const calculateStats = (launches) => {
  const total = launches.length;
  const successful = launches.filter(l => l.success === true).length;
  const failed = launches.filter(l => l.success === false).length;
  const upcoming = launches.filter(l => l.upcoming === true).length;

  return {
    total,
    successful,
    failed,
    upcoming,
    successRate: total > 0 ? ((successful / (successful + failed)) * 100).toFixed(1) : 0
  };
};

// Extraer ID de video de YouTube
export const getYouTubeId = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};
