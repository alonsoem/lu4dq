import axios from 'axios';


const foreignRequest = (type, fullPath,params,config) => axios
    .request({ url: `${fullPath}`, method: type, params:params, headers:config})
    .then(req => req.data);

const foreignPost = (fullPath, formData )=> 
    axios
        .post(fullPath, formData,{'Control-Allow-Origin':'*'})
        .then(req => req.data);


// Llamadas del panel de administración: envían el token que entregó el login.
const adminHeaders = () => ({'X-Admin-Token': sessionStorage.getItem("token") || ""});

const handleExpiredSession = (error) => {
    if (error.response && error.response.status === 401) {
        // Sin token, NavAdmin redirige al login en la próxima pantalla.
        sessionStorage.removeItem("token");
        window.alert("Tu sesión de administrador venció. Volvé a ingresar para continuar.");
    }
    throw error;
};

const adminRequest = (fullPath, params) => axios
    .get(fullPath, {params: params, headers: adminHeaders()})
    .then(req => req.data)
    .catch(handleExpiredSession);

const adminPost = (fullPath, formData) => axios
    .post(fullPath, formData, {headers: adminHeaders()})
    .then(req => req.data)
    .catch(handleExpiredSession);


export const postOneQSO = (params) => foreignRequest('get', 'https://lu4dq.qrits.com.ar/api/uploadQSO.php',params,{'Content-Type':'Content-Type: text/html'});
export const demoCreator = (params) => foreignRequest('get', 'https://lu4dq.qrits.com.ar/api/demoCreator.php',params,{'Content-Type':'Content-Type: text/html','Control-Allow-Origin':'*'});
export const getQsl = (params) => foreignRequest('get', 'https://lu4dq.qrits.com.ar/api/qslCreator.php',params,{'Content-Type':'Content-Type: text/html','Control-Allow-Origin':'*'});
export const getResumedActivities = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/activityLog.php',params,{'Content-Type':'Content-Type: application/json'});
export const getContestResults = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getContestResults.php',params,{'Content-Type':'Content-Type: application/json'});
export const getActivities = () => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getActivities.php',null,{'Content-Type':'Content-Type: application/json'});
export const getAllActivities = () => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getAllActivities.php',null,{'Content-Type':'Content-Type: application/json'});
export const getActivity = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getActivityProperties.php',params,{'Content-Type':'Content-Type: application/json'});
export const getActivityStations = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getActivityStations.php',params,{'Content-Type':'Content-Type: application/json'});

export const postFile = (form) => foreignPost('https://lu4dq.qrits.com.ar/api/postFile.php',form);
export const getName = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getNames.php',params,{'Content-Type':'Content-Type: application/json'});
// Registro público: solo da de alta estaciones nuevas.
export const putName = (form) => foreignPost('https://lu4dq.qrits.com.ar/api/putName.php',form);
// Panel: modifica una estación existente.
export const updateStation = (form) => adminPost('https://lu4dq.qrits.com.ar/api/putName.php', form);

export const putProfile = (form) => foreignPost('https://lu4dq.qrits.com.ar/api/putProfile.php',form);

export const checkName = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/checkName.php',params,{'Content-Type':'Content-Type: application/json'});

export const getQsoList = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getQsos.php',params,{'Content-Type':'Content-Type: application/json'});
export const getMessages = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getMessages.php',params,{'Content-Type':'Content-Type: application/json'});
export const getStatusRank = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getStatusRank.php',params,{'Content-Type':'Content-Type: application/json'});
export const getStatsByMode = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getStatsByMode.php',params,{'Content-Type':'Content-Type: application/json'});
export const getStatsByBand = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getStatsByBand.php',params,{'Content-Type':'Content-Type: application/json'});
export const getStatsByDate = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getStatsByDate.php',params,{'Content-Type':'Content-Type: application/json'});

export const getGlobalStatusRank = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getGlobalStatusRank.php',params,{'Content-Type':'Content-Type: application/json'});
export const getGlobalStatsByMode = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getGlobalStatsByMode.php',params,{'Content-Type':'Content-Type: application/json'});
export const getGlobalStatsByBand = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getGlobalStatsByBand.php',params,{'Content-Type':'Content-Type: application/json'});


export const getEnabledActivities = () => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getEnabledActivities.php',null,{'Content-Type':'Content-Type: application/json'});

export const getQsoCheck = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getQsoCheck.php',params,{'Content-Type':'Content-Type: application/json'});
export const getBand = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getBandsNew.php',params,{'Content-Type':'Content-Type: application/json'});

export const setActivity = (form) => adminPost('https://lu4dq.qrits.com.ar/api/setActivity.php', form);
export const setPreActivity = (form) => foreignPost('https://lu4dq.qrits.com.ar/api/setPreActivity.php',form);
export const updateActivity = (form) => adminPost('https://lu4dq.qrits.com.ar/api/updateActivity.php', form);
export const setStatus = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/setEnabled.php', params);

export const getDocuments = () => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getDocuments.php',null,{'Content-Type':'Content-Type: application/json'});
export const postDocument = (form) => adminPost('https://lu4dq.qrits.com.ar/api/postDocument.php', form);
export const putDocument = (form) => adminPost('https://lu4dq.qrits.com.ar/api/putDocument.php', form);
export const getDocumentById = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getDocumentById.php',params,{'Content-Type':'Content-Type: application/json'});

export const addNewStation = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/core/addNewStationToActivity.php', params);
export const removeStation = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/core/removeStationToActivity.php', params);

export const addDocumentWithRange = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/core/addDocumentToActivity.php', params);
export const removeDocumentWithRange = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/core/removeDocumentToActivity.php', params);

export const postStatistics = (params) => foreignRequest('get', 'https://lu4dq.qrits.com.ar/api/preQsoStatistics.php',params,{'Content-Type':'Content-Type: text/html'});

export const postLogin = (body) => foreignPost("https://lu4dq.qrits.com.ar/api/authenticate.php", body);

export const postAutoLogin = (body) => foreignPost("https://lu4dq.qrits.com.ar/api/autoLogin.php", body);

export const getStations = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/getStationDetails.php', params);
export const getContestStations = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/getContestStations.php', params);

export const addMode = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/core/addModeToActivity.php', params);
export const removeMode = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/core/removeModeFromActivity.php', params);
export const getActivityModes = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getActivityModes.php',params,{'Content-Type':'Content-Type: application/json'});

export const putRecoveryOnQueue = (body) => foreignPost("https://lu4dq.qrits.com.ar/api/putStationToRecovery.php", body);
export const putRecoveryOnQueueWithGet = (params) => adminRequest('https://lu4dq.qrits.com.ar/api/putStationToRecoveryAdmin.php', params);

export const putAnnouncement = (form) => foreignPost('https://lu4dq.qrits.com.ar/api/putAnnouncement.php',form);

export const putMessage = (form) => foreignPost('https://lu4dq.qrits.com.ar/api/putMessage.php',form);

export const getDocumentsByActivityId = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getActivityDocumentsByRange.php',params,{'Content-Type':'Content-Type: application/json'});
export const getAchievementsFromStation = (params) => foreignRequest('get','https://lu4dq.qrits.com.ar/api/getCertificatesByStation.php',params,{'Content-Type':'Content-Type: application/json'});
