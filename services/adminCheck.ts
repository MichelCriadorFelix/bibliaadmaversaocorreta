import { db } from './database';

// A checagem "este usuário é admin?" roda UMA vez por e-mail, não uma vez por componente.
// (Uma aula tem dezenas de referências bíblicas e Pérolas; antes cada uma consultava o banco ao montar.)
const cache = new Map<string, Promise<boolean>>();

export const getAdminCheck = (email: string): Promise<boolean> => {
    const key = email.toLowerCase().trim();
    let p = cache.get(key);
    if (!p) {
        p = db.entities.ReadingProgress.filter({ user_email: email })
            .then((profiles: any[]) => !!(profiles && profiles.length > 0 && profiles[0].role === 'admin'))
            .catch(() => { cache.delete(key); return false; });
        cache.set(key, p);
    }
    return p;
};

export const checkLocalUserIsAdmin = async (): Promise<boolean> => {
    try {
        const saved = localStorage.getItem('adma_user');
        if (!saved) return false;
        const u = JSON.parse(saved);
        return u?.user_email ? await getAdminCheck(u.user_email) : false;
    } catch {
        return false;
    }
};
