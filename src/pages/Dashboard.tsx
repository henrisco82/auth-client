import { useOAuth } from '@/contexts/OAuthContext';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { LogOut, CheckCircle2, RefreshCw, User } from 'lucide-react';
import { useState } from 'react';

export default function Dashboard() {
  const { token, userInfo, logout, tokenPayload, getScopes } = useOAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Check if user is logged in
  if (!token) {
    return null;
  }

  // Access token information
  const accessToken = token;


  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      // For now, just show that refresh is attempted
      // In a full implementation, this would use refresh tokens
      console.log('Token refresh attempted');
      setTimeout(() => setIsRefreshing(false), 1000);
    } catch (error) {
      console.error('Failed to refresh tokens:', error);
      setIsRefreshing(false);
    }
  };

  const accessTokenPayload = tokenPayload;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Dashboard</CardTitle>
            <CardDescription>
              You're successfully authenticated with oidc-spa
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Successfully authenticated! Tokens are automatically managed.
              </AlertDescription>
            </Alert>

            {/* User Information */}
            {userInfo && (
              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <User className="h-5 w-5 text-slate-600" />
                  <h3 className="font-semibold">User Information</h3>
                </div>
                <div className="space-y-1 text-sm">
                  <p><span className="font-medium">Subject:</span> {userInfo.sub}</p>
                  {userInfo.email && (
                    <p><span className="font-medium">Email:</span> {userInfo.email}</p>
                  )}
                  {userInfo.name && (
                    <p><span className="font-medium">Name:</span> {userInfo.name}</p>
                  )}
                </div>
              </div>
            )}

            {/* Token Information */}
            {accessTokenPayload && (
              <div className="bg-slate-50 rounded-lg p-4">
                <h3 className="font-semibold mb-3">Token Information</h3>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium text-slate-600">Scopes:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {getScopes(accessTokenPayload.scope).map((scope: string) => (
                        <Badge key={scope} variant="secondary">{scope}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="font-medium text-slate-600">Issued:</span>{' '}
                    {new Date(accessTokenPayload.iat * 1000).toLocaleString()}
                  </div>
                  <div className="text-sm">
                    <span className="font-medium text-slate-600">Expires:</span>{' '}
                    {new Date(accessTokenPayload.exp * 1000).toLocaleString()}
                  </div>
                  <div className="text-sm">
                    <span className="font-medium text-slate-600">Time until expiry:</span>{' '}
                    {Math.max(0, Math.floor((accessTokenPayload.exp * 1000 - Date.now()) / 1000 / 60))} minutes
                  </div>
                </div>
              </div>
            )}

            {/* Access Token Display */}
            <div className="bg-slate-50 rounded-lg p-4">
              <h3 className="font-semibold mb-2 text-sm">Access Token (JWT)</h3>
              <div className="bg-white border rounded p-3 text-xs font-mono break-all text-slate-700 max-h-32 overflow-y-auto">
                {accessToken}
              </div>
            </div>


            {/* Features Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2 text-blue-900">oidc-spa Features Active:</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>✅ Automatic token refresh (happens before expiry)</li>
                <li>✅ Silent token renewal (no page reload needed)</li>
                <li>✅ PKCE security (automatic)</li>
                <li>✅ Secure token storage</li>
                <li>✅ Session monitoring</li>
              </ul>
            </div>
          </CardContent>

          <CardFooter className="flex gap-2">
            <Button
              onClick={handleRefresh}
              variant="outline"
              className="flex-1"
              disabled={isRefreshing}
            >
              <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Refreshing...' : 'Refresh Tokens'}
            </Button>
            <Button
              onClick={logout}
              variant="outline"
              className="flex-1"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}