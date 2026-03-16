import { NextRequest, NextResponse } from 'next/server';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import { SiteConfig } from '@/lib/types';

const dataPath = path.join(process.cwd(), 'src', 'data', 'site-config.json');

async function getConfig(): Promise<SiteConfig> {
  const fileContent = await readFile(dataPath, 'utf8');
  return JSON.parse(fileContent);
}

async function saveConfig(config: SiteConfig): Promise<void> {
  await writeFile(dataPath, JSON.stringify(config, null, 2), 'utf8');
}

export async function GET() {
  try {
    const config = await getConfig();
    return NextResponse.json(config);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const updatedConfig: SiteConfig = await request.json();
    
    // Basic validation
    if (!updatedConfig.shopName || !updatedConfig.zaloNumber) {
      return NextResponse.json({ error: 'Shop name and Zalo number are required' }, { status: 400 });
    }

    await saveConfig(updatedConfig);
    return NextResponse.json({ success: true, config: updatedConfig });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
