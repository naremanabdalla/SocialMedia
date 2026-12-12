import type { HUserDocument } from "../DB/Models/user.model.js";
import type { ITokenPayload } from "../Utils/secuirty/tokens.js";

declare global{
    namespace Express{
        interface Request{
            user?:HUserDocument;
            decoded?:ITokenPayload
        }
    }
}