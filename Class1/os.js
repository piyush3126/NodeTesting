const os = require('os');
const user = {
    userInfo:os.userInfo(),
    platform:os.platform(),
    type:os.type(),
    versionInfo:os.version()
}
 console.log(user)