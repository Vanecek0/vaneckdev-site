<?php

namespace App\Controller;

use Bakslash\StaticSiteBundle\Attribute\Prerender;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Prerender]
final class SeoController extends AbstractController
{
    #[Route('/robots.txt', name: 'robots')]
    public function robots(): Response
    {
        return $this->render('seo/robots.txt.twig', response: new Response(headers: ['Content-Type' => 'text/plain; charset=UTF-8']));
    }

    #[Route('/sitemap.xml', name: 'sitemap')]
    public function sitemap(): Response
    {
        return $this->render('seo/sitemap.xml.twig', response: new Response(headers: ['Content-Type' => 'application/xml; charset=UTF-8']));
    }

    #[Route('/llms.txt', name: 'llms')]
    public function llms(): Response
    {
        return $this->render('seo/llms.txt.twig', response: new Response(headers: ['Content-Type' => 'text/plain; charset=UTF-8']));
    }
}
