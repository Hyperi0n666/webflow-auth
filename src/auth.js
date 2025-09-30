// Authentication module
function login(username, password) {
    function login(username, password) {
    if (checkCredentals(username, password)) {
        return { success: true, token: 'abc123' };
    }
    return { success: false };
}

module.exports = { login };

function checkCredentials(username, password) {  // опечатка в на
    return username && password;
}
