<?php

namespace OmniChat\Providers;

use Illuminate\Support\ServiceProvider;

class ChatServiceProvider extends ServiceProvider
{
    public function register()
    {
        $this->mergeConfigFrom(__DIR__.'/../../config/omnichat.php', 'omnichat');
    }

    public function boot()
    {
        if ($this->app->runningInConsole()) {
            $this->publishes([
                __DIR__.'/../../config/omnichat.php' => config_path('omnichat.php'),
            ], 'omnichat-config');

            $this->loadMigrationsFrom(__DIR__.'/../../database/migrations');
        }

        $this->loadRoutesFrom(__DIR__.'/../../routes/api.php');
        $this->loadViewsFrom(__DIR__.'/../../resources/views', 'omnichat');

        $router = $this->app['router'];
        $router->aliasMiddleware('omnichat.tenant', \OmniChat\Http\Middleware\MultiTenantMiddleware::class);
        $router->aliasMiddleware('omnichat.cors', \OmniChat\Http\Middleware\WidgetCorsMiddleware::class);
    }
}
