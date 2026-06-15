import { Controller, Get } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiProperty,
  ApiTags,
} from '@nestjs/swagger';

type HealthStatus = 'ok';

class HealthResponseDto {
  @ApiProperty({ enum: ['ok'], example: 'ok', type: String })
  declare status: HealthStatus;

  @ApiProperty({ example: '2026-05-18T00:00:00.000Z', type: String })
  declare timestamp: string;

  @ApiProperty({ example: 42, type: Number })
  declare uptimeSeconds: number;
}

type HealthResponse = HealthResponseDto;

function createHealthResponse(): HealthResponse {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
  };
}

@ApiTags('health')
@Controller('health')
export class HealthController {
  @ApiOperation({ summary: 'Check service health' })
  @ApiOkResponse({ type: HealthResponseDto })
  @Get()
  check(): HealthResponse {
    return createHealthResponse();
  }

  @ApiOperation({ summary: 'Check liveness' })
  @ApiOkResponse({ type: HealthResponseDto })
  @Get('live')
  live(): HealthResponse {
    return createHealthResponse();
  }

  @ApiOperation({ summary: 'Check readiness' })
  @ApiOkResponse({ type: HealthResponseDto })
  @Get('ready')
  ready(): HealthResponse {
    return createHealthResponse();
  }
}
