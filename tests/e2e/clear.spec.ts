import { test, expect, type Page } from '@playwright/test';

const DIRECTION_KEY: Record<string, string> = {
  '上': 'ArrowUp',
  '右': 'ArrowRight',
  '下': 'ArrowDown',
  '左': 'ArrowLeft',
};

const expand = (source: string) => {
  const tokens: string[] = [];
  for (let i = 0; i < source.length;) {
    const char = source[i];
    if (DIRECTION_KEY[char]) {
      tokens.push(char);
      i += 1;
    } else if (char === '×') {
      const match = source.slice(i + 1).match(/^\d+/);
      if (!match) throw new Error(`Invalid repeat in solution: ${source}`);
      const count = Number(match[0]);
      for (let k = 1; k < count; k += 1) tokens.push(tokens[tokens.length - 1]);
      i += 1 + match[0].length;
    } else {
      i += 1;
    }
  }
  return tokens;
};

type StageCase = {
  name: string;
  path: string;
  solution: string[];
  allclear?: boolean;
};

const STAGES: StageCase[] = [
  { name: 'STAGE 1', path: '/stages/1', solution: expand('右右下右下下左') },
  {
    name: 'STAGE 2',
    path: '/stages/2',
    solution: ['右', 'T', '右', 'A', '右', 'R', '右', 'T', '左', '左', '下', 'L', '上', '上', 'O'],
  },
  { name: 'STAGE 3', path: '/stages/3', solution: ['S', 'Q', 'U', 'A', 'R', 'E'] },
  { name: 'STAGE 4-1', path: '/stages/4-1', solution: ['下', '右', 'Enter', '右'] },
  {
    name: 'STAGE 4-2',
    path: '/stages/4-2',
    solution: [
      'Toggle', '下', '下', '右', '右', 'Enter', '左', '上', 'Enter',
      '上', '左', '左', '下', 'Enter', 'Toggle', '右', '下', '下',
    ],
  },
  {
    name: 'STAGE 4-3',
    path: '/stages/4-3',
    solution: [
      'Toggle', '右', '右', 'Enter', '右', '上', 'Enter', '左', '左', '下', '下',
      'Enter', '上', '左', 'Enter', '下', 'Enter', '上', '上', '右', 'Enter',
      'Toggle', 'Enter', '右', 'Enter', '下', 'Enter', '右',
    ],
  },
  {
    name: 'STAGE 5',
    path: '/stages/5',
    solution: ['下', '右', '下', '左', '左', '左', '左', '上', '右', '上'],
  },
  { name: 'STAGE 6', path: '/stages/6', solution: ['C', 'E', 'L', 'L'] },
  { name: 'STAGE 7', path: '/stages/7', solution: ['S', 'I', 'L', 'E', 'N', 'T'] },
  {
    name: 'STAGE 8',
    path: '/stages/8',
    solution: expand('上左上上右上左左下左上左×3下右下下左下下右下右上×4右下右下下左下右右上右'),
  },
  {
    name: 'STAGE 9-1',
    path: '/stages/9-1',
    solution: ['左', '左', '上', '左', '左', '下', '下', '右', '下', '右', '右', '下'],
  },
  {
    name: 'STAGE 9-2',
    path: '/stages/9-2',
    solution: ['上', '左', '左', '下', '左', '下', '下', '右', '右', '下'],
  },
  { name: 'STAGE 10', path: '/stages/10', solution: ['D', 'I', 'C', 'E'] },
  {
    name: 'ALL CLEAR',
    path: '/allclear',
    allclear: true,
    solution: [
      '上', '左', 'Enter', '右', '下', 'Enter', 'Enter', 'Enter',
      '上', 'Enter', '下', '下', '下', 'Enter', 'Enter',
    ],
  },
];

const solvePc = async (page: Page, solution: string[]) => {
  for (const token of solution) {
    if (token === 'Toggle') {
      await page.getByRole('button', { name: '丸を切り替える' }).click();
      await page.waitForTimeout(20);
    } else if (DIRECTION_KEY[token]) {
      await page.keyboard.press(DIRECTION_KEY[token]);
    } else if (/^[A-Z]$/.test(token)) {
      await page.keyboard.press(token.toLowerCase());
    } else {
      await page.keyboard.press(token);
    }
  }
};

const solveMobile = async (page: Page, solution: string[]) => {
  let lettersOpen = false;
  for (const token of solution) {
    if (token === 'Toggle') {
      await page.getByRole('button', { name: '丸を切り替える' }).tap();
      await page.waitForTimeout(20);
    } else if (DIRECTION_KEY[token]) {
      await page.getByRole('button', { name: token, exact: true }).tap();
    } else if (token === 'Enter') {
      await page.getByRole('button', { name: 'Enter', exact: true }).tap();
    } else if (/^[A-Z]$/.test(token)) {
      if (!lettersOpen) {
        await page.locator('.touch-abc').tap();
        lettersOpen = true;
      }
      await page.getByRole('button', { name: token, exact: true }).tap();
    } else {
      throw new Error(`Unknown mobile input token: ${token}`);
    }
  }
};

for (const stage of STAGES) {
  test(`${stage.name} can be cleared`, async ({ page }, testInfo) => {
    await page.goto(stage.path);

    if (testInfo.project.name === 'mobile') await solveMobile(page, stage.solution);
    else await solvePc(page, stage.solution);

    await expect(page.locator('.displayClear.is-shown')).toBeVisible();
    if (stage.allclear) {
      await expect(page.locator('.clear-message')).toContainText('全ステージクリアおめでとうございます');
    } else {
      await expect(page.locator('.clear-message')).toContainText('Number:');
    }

    const share = page.locator('.clear-links .link-button', { hasText: 'Xで共有' });
    await expect(share).toBeVisible();
    await expect(share).toHaveAttribute('href', /^https:\/\/x\.com\/intent\/post\?/);
    await expect(share).toHaveAttribute('target', '_blank');
  });
}

test('clear screen next link opens the next stage', async ({ page }, testInfo) => {
  await page.goto('/stages/1');
  if (testInfo.project.name === 'mobile') await solveMobile(page, STAGES[0].solution);
  else await solvePc(page, STAGES[0].solution);

  await page.getByRole('link', { name: 'STAGE 2 へ進む' }).click();
  await expect(page).toHaveURL(/\/stages\/2$/);
});

test('mobile: swiping the board clears STAGE 1', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'mobile only');

  await page.goto('/stages/1');
  const box = await page.locator('.box').boundingBox();
  if (!box) throw new Error('Board is not visible');

  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const cdp = await page.context().newCDPSession(page);
  const swipes: [number, number][] = [
    [90, 0], [90, 0], [0, 90], [90, 0], [0, 90], [0, 90], [-90, 0],
  ];

  for (const [dx, dy] of swipes) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x, y, id: 1 }],
    });
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: x + dx, y: y + dy, id: 1 }],
    });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(50);
  }

  await expect(page.locator('.displayClear.is-shown')).toBeVisible();
});

test('share URL exposes OGP metadata and redirects to top', async ({ page, request }) => {
  const response = await request.get('/clear');
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  expect(html).toContain('property="og:image"');
  expect(html).toContain('https://haze.kaiix.dev/og/allclear.png');
  expect(html).toContain('name="twitter:card"');
  expect(html).toContain('content="summary_large_image"');

  await page.goto('/clear');
  await expect(page).toHaveURL('http://127.0.0.1:4174/');
});
