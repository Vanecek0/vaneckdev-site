<?php

namespace App\Controller;

use Bakslash\StaticSiteBundle\Attribute\Prerender;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Prerender]
final class IndexController extends AbstractController
{
    #[Route(['cs' => '/', 'sk' => '/sk/', 'en' => '/en/'], name: 'homepage')]
    public function index(): Response
    {
        return $this->render('pages/index.html.twig');
    }

    #[Route('/404.html', name: 'not_found')]
    public function notFound(): Response
    {
        return $this->render('pages/not_found.html.twig');
    }

    #[Route('/manifest.webmanifest', name: 'manifest', format: 'webmanifest')]
    public function manifest(): Response
    {
        return $this->render('manifest.webmanifest.twig', response: new Response(headers: ['Content-Type' => 'application/manifest+json']));
    }
}
