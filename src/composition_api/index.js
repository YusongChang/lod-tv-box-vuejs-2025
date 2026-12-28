import cookie from './cookie';
import dateFormat from './dateFormat';
import { lastDeduct } from './lastDeduct';
import { lastLodDeduct } from './lastLodDeduct';
import { handleStatus } from './swal';
const Cookie = new cookie();
const DateFormat = new dateFormat();
export { Cookie, DateFormat, lastDeduct, lastLodDeduct, handleStatus }