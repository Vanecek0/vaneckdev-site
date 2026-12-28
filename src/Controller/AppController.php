<?php

namespace App\Controller;

use Bakslash\StaticSiteBundle\Attribute\Prerender;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Prerender(params: [['app' => 'bookee'], ['app' => 'puff-tracker']])]
#[Route(requirements: ['app' => 'bookee|puff-tracker'])]
final class AppController extends AbstractController
{
    #[Route(['cs' => '/{app}/', 'sk' => '/sk/{app}/', 'en' => '/en/{app}/'], name: 'app')]
    public function app(string $app): Response
    {
        return $this->render("pages/$app.html.twig");
    }

    #[Route(['cs' => '/{app}/soukromi/', 'sk' => '/sk/{app}/sukromie/', 'en' => '/en/{app}/privacy/'], name: 'privacy')]
    public function privacy(string $app, string $_locale): Response
    {
        return $this->render("legal/$_locale/$app-privacy.html.twig");
    }

    #[Route(['cs' => '/{app}/podminky/', 'sk' => '/sk/{app}/podmienky/', 'en' => '/en/{app}/terms/'], name: 'terms')]
    public function terms(string $app, string $_locale): Response
    {
        return $this->render("legal/$_locale/$app-terms.html.twig");
    }
}
