import { Navigate, Outlet } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';
import { UserRole } from '../../types/portal';

interface ProtectedRouteProps {
  allowedRole: UserRole;
}

export function ProtectedRoute({ allowedRole }: ProtectedRouteProps) {
  const { currentUser } = usePortal();

  if (!currentUser) {
    return (
      <Navigate
        to={allowedRole === 'admin' ? '/admin/login' : '/login'}
        replace
      />
    );
  }

  if (currentUser.role !== allowedRole) {
    return (
      <Navigate
        to={currentUser.role === 'admin' ? '/admin/dashboard' : '/customer/dashboard'}
        replace
      />
    );
  }

  return <Outlet />;
}
