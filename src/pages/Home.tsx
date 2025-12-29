import { useOAuth } from '@/contexts/OAuthContext';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogIn, Shield, Key, Server } from 'lucide-react';

export default function Home() {
  const { isAuthenticated, login } = useOAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    await login();
  };

  if (isAuthenticated) {
    navigate('/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            OAuth 2.0 Client with oidc-spa
          </h1>
          <p className="text-xl text-slate-600">
            Secure authentication powered by Spring Boot Authorization Server
          </p>
        </div>

        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl">Welcome!</CardTitle>
            <CardDescription className="text-lg">
              This application demonstrates OAuth 2.0 authentication using the oidc-spa library
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4">
                <Shield className="h-6 w-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Enhanced Security</h3>
                  <p className="text-sm text-slate-600">
                    Automatic PKCE, DPoP support, and XSS protection built-in
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Key className="h-6 w-6 text-green-600 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Token Management</h3>
                  <p className="text-sm text-slate-600">
                    Automatic token refresh and silent renewal
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Server className="h-6 w-6 text-purple-600 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Spring Boot Integration</h3>
                  <p className="text-sm text-slate-600">
                    Seamless integration with Spring Authorization Server
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <LogIn className="h-6 w-6 text-orange-600 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Simple API</h3>
                  <p className="text-sm text-slate-600">
                    Clean, intuitive API with React hooks
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t">
              <Button 
                onClick={handleLogin}
                size="lg"
                className="w-full sm:w-auto"
              >
                <LogIn className="mr-2 h-5 w-5" />
                Sign In with OAuth
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}