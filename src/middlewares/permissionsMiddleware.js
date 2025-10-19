// Permissions pode ser chamado de também de roleMiddleware porque lida com permissões baseadas em função (role-based access control - RBAC) 
// Middleware para verificar se o usuário autenticado possui a função necessária para acessar um recurso específico.
export function checkRole(requiredRole) { // 'admin', 'employee'...
    return (req, res, next) => {
        const user = req.user; // Populado pelo authMiddleware

        if (!user || user.role !== requiredRole) {
            // 403 Forbidden: autenticado, mas sem permissão para acessar o recurso.
            return res.status(403).json({ message: 'Acesso negado. Permissões insuficientes.' });
        }

        next();
    };
}