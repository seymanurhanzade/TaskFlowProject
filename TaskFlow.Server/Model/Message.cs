namespace TaskFlow.Server.Model
{
    internal class Message
    {
        private object value;
        private string v;
        private string callback;
        private Dictionary<string, string> param;

        public Message(object value, string v, string callback, Dictionary<string, string> param)
        {
            this.value = value;
            this.v = v;
            this.callback = callback;
            this.param = param;
        }
    }
}