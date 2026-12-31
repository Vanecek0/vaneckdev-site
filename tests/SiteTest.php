<?php

namespace App\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\Yaml\Yaml;

final class SiteTest extends WebTestCase
{
    private const PAGES = [
        ['/', '/sk/', '/en/'],
        ['/bookee/', '/sk/bookee/', '/en/bookee/'],
        ['/bookee/soukromi/', '/sk/bookee/sukromie/', '/en/bookee/privacy/'],
        ['/bookee/podminky/', '/sk/bookee/podmienky/', '/en/bookee/terms/'],
        ['/puff-tracker/', '/sk/puff-tracker/', '/en/puff-tracker/'],
        ['/puff-tracker/soukromi/', '/sk/puff-tracker/sukromie/', '/en/puff-tracker/privacy/'],
        ['/puff-tracker/podminky/', '/sk/puff-tracker/podmienky/', '/en/puff-tracker/terms/'],
    ];

    /** @return iterable<string, array{string, string, list<string>}> */
    public static function pages(): iterable
    {
        foreach (self::PAGES as $translations) {
            foreach ($translations as $index => $path) {
                yield $path => [$path, ['cs', 'sk', 'en'][$index], $translations];
            }
        }
    }

    /** @param list<string> $translations */
    #[DataProvider('pages')]
    public function testPageLinksToItsTranslations(string $path, string $locale, array $translations): void
    {
        $crawler = static::createClient()->request('GET', $path);

        self::assertResponseIsSuccessful();
        self::assertSame($locale, $crawler->filter('html')->attr('lang'));
        self::assertCount(1, $crawler->filter('h1'));
        self::assertSame($translations, $crawler->filter('details a')->extract(['href']));
    }

    public function testEveryInternalLinkWorks(): void
    {
        $client = static::createClient();
        $links = [];

        foreach (self::pages() as [$path]) {
            $links = [...$links, ...$client->request('GET', $path)->filter('a[href^="/"]')->extract(['href'])];
        }

        foreach (array_unique($links) as $link) {
            $client->request('GET', $link);
            self::assertResponseIsSuccessful($link);
        }
    }

    public function testLegalPagesNameTheControllerAndAreIndexed(): void
    {
        $client = static::createClient();

        $client->request('GET', '/bookee/soukromi/');
        self::assertSelectorTextContains('#kontakt', 'Pavel Vaněček, Stožice 17, 389 01 Vodňany');
        self::assertSelectorTextContains('main', 'Platí od 30. 12. 2026.');
        self::assertSelectorNotExists('meta[name="robots"][content*="noindex"]');

        $client->request('GET', '/puff-tracker/soukromi/');
        self::assertSelectorTextContains('main', 'Platí od 31. 12. 2026.');

        $client->request('GET', '/sitemap.xml');
        self::assertStringContainsString('/sk/bookee/sukromie/</loc>', $client->getResponse()->getContent());
    }

    public function testTranslationsHaveTheSameKeys(): void
    {
        $keys = static function (array $messages, string $prefix = '') use (&$keys): array {
            $result = [];
            foreach ($messages as $key => $message) {
                $result = [...$result, ...(\is_array($message) ? $keys($message, "$prefix$key.") : ["$prefix$key"])];
            }

            return $result;
        };
        [$cs, $sk, $en] = array_map(static fn (string $locale): array => $keys(Yaml::parseFile(\dirname(__DIR__)."/translations/messages.$locale.yaml")), ['cs', 'sk', 'en']);

        self::assertSame($cs, $sk);
        self::assertSame($cs, $en);
    }
}
