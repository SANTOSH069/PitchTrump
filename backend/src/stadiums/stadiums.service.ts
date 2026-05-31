/**
 * Stadiums service
 */

import { Injectable } from '@nestjs/common';
import { getUnlockedStadiums } from '@shared/constants/stadiums';

@Injectable()
export class StadiumsService {
  getUnlockedStadiums() {
    return getUnlockedStadiums();
  }
}
