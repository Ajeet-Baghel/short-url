
const sessionStore = new Map();


function setUser(sessionId, user) {
    sessionStore.set(sessionId, user);
}


function getUser(sessionId) {
    return sessionStore.get(sessionId);
}

module.exports = { setUser, getUser };
