import { Events, Message, PartialMessage } from 'discord.js';
import { serializeMessage, syncReply } from '../../services/messageReplies';
import { HTTP_URL_PATTERN } from '../../utils/helpers';

export default {
  name: Events.MessageCreate,
  async execute(message: Message | PartialMessage): Promise<void> {
    if (!message.partial && !HTTP_URL_PATTERN.test(message.content)) return;
    return serializeMessage(message.id, () => syncReply(message));
  },
};
